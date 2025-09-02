import { supabase } from './supabase'

// Example database operations

// Users table operations
export const createUserProfile = async (userId, profileData) => {
  const { data, error } = await supabase
    .from('profiles')
    .insert([
      {
        id: userId,
        ...profileData,
        created_at: new Date().toISOString(),
      }
    ])
  return { data, error }
}

export const getUserProfile = async (userId) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()
  return { data, error }
}

export const updateUserProfile = async (userId, updates) => {
  const { data, error } = await supabase
    .from('profiles')
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq('id', userId)
  return { data, error }
}

// Generic CRUD operations
export const fetchRecords = async (table, filters = {}) => {
  let query = supabase.from(table).select('*')
  
  Object.entries(filters).forEach(([key, value]) => {
    query = query.eq(key, value)
  })
  
  const { data, error } = await query
  return { data, error }
}

export const createRecord = async (table, data) => {
  const { data: result, error } = await supabase
    .from(table)
    .insert([data])
    .select()
  return { data: result, error }
}

export const updateRecord = async (table, id, updates) => {
  const { data, error } = await supabase
    .from(table)
    .update(updates)
    .eq('id', id)
    .select()
  return { data, error }
}

export const deleteRecord = async (table, id) => {
  const { data, error } = await supabase
    .from(table)
    .delete()
    .eq('id', id)
  return { data, error }
}

// Real-time subscriptions
export const subscribeToTable = (table, callback) => {
  const subscription = supabase
    .channel(`public:${table}`)
    .on('postgres_changes', 
      { event: '*', schema: 'public', table: table },
      callback
    )
    .subscribe()
  
  return subscription
}

// File storage operations
export const uploadFile = async (bucket, fileName, file) => {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(fileName, file)
  return { data, error }
}

export const downloadFile = async (bucket, fileName) => {
  const { data, error } = await supabase.storage
    .from(bucket)
    .download(fileName)
  return { data, error }
}

export const getFileUrl = (bucket, fileName) => {
  const { data } = supabase.storage
    .from(bucket)
    .getPublicUrl(fileName)
  return data.publicUrl
}
