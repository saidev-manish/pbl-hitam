#!/usr/bin/env node
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vyixnxhjhwrcsbidehvj.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ5aXhueGhqaHdyY3NiaWRlaHZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYwNDQzNDIsImV4cCI6MjA5MTYyMDM0Mn0.sBlXbX-rVE4NbZIZDxhS1o3wJC3AE88iVzFMwGJjeVs'

const supabase = createClient(supabaseUrl, supabaseKey)

async function seedProducts() {
  try {
    console.log('Calling seed function...')
    
    const { data, error } = await supabase
      .rpc('seed_electronic_products')

    if (error) {
      console.error('Error calling seed function:', error)
      process.exit(1)
    }

    console.log('✅ Successfully seeded products!')
    console.log(JSON.stringify(data, null, 2))
    
    process.exit(0)
  } catch (err) {
    console.error('Fatal error:', err)
    process.exit(1)
  }
}

seedProducts()
