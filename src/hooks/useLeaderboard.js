import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'

export function useLeaderboard(playerName) {
  const [leaderboard, setLeaderboard] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [personalBest, setPersonalBest] = useState(null)

  const fetchLeaderboard = useCallback(async () => {
    if (!supabase) {
      setIsLoading(false)
      return
    }

    const { data, error } = await supabase
      .from('scores')
      .select('player_name, score, created_at')
      .order('score', { ascending: false })
      .limit(50)

    if (!error && data) {
      setLeaderboard(data)
    }
    setIsLoading(false)
  }, [])

  const fetchPersonalBest = useCallback(async () => {
    if (!supabase || !playerName) return

    const { data } = await supabase
      .from('scores')
      .select('score')
      .eq('player_name', playerName)
      .order('score', { ascending: false })
      .limit(1)

    if (data && data.length > 0) {
      setPersonalBest(data[0].score)
    }
  }, [playerName])

  useEffect(() => {
    fetchLeaderboard()
    fetchPersonalBest()
  }, [fetchLeaderboard, fetchPersonalBest])

  useEffect(() => {
    if (!supabase) return

    const channel = supabase
      .channel('scores-realtime')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'scores' }, () => {
        fetchLeaderboard()
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [fetchLeaderboard])

  const submitScore = useCallback(async (name, score) => {
    if (!supabase) return false

    const { error } = await supabase
      .from('scores')
      .insert([{ player_name: name, score }])

    if (!error) {
      await fetchLeaderboard()
      await fetchPersonalBest()
      return true
    }
    return false
  }, [fetchLeaderboard, fetchPersonalBest])

  return {
    leaderboard,
    isLoading,
    submitScore,
    personalBest,
  }
}
