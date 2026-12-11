export type User = {
  id: string
  username: string
  email: string
  password: string
  role: 'superadmin' | 'admin' | 'editor' | 'author' | 'guest'
  created_at: string
  updated_at: string
}
