import * as Supabase from '@supabase/supabase-js'

const supabaseUrl = 'https://peaqkjkcqngddaixskgy.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBlYXFramtjcW5nZGRhaXhza2d5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIzOTQwNjUsImV4cCI6MjA5Nzk3MDA2NX0.CdX9zJqcSaEXSdrz4KSgLvS8CzxgGOEzysod4Cp6qiY';

export const supabase = Supabase.createClient(supabaseUrl, supabaseAnonKey)
