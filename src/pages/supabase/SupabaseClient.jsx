import { createClient } from '@supabase/supabase-js'

// Substitua pelas chaves do projeto que você criou no painel da Supabase
const supabaseUrl = 'https://xhzualpxjlkecrnwwzkl.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhoenVhbHB4amxrZWNybnd3emtsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUxNzE3OTYsImV4cCI6MjEwMDc0Nzc5Nn0.b2Pe_zvYwXvCgpxvUY6OuG1LfrKzKsMp04GuNHScd-A'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
