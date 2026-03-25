import axiosInstance from './axios'

export default {
  async getUsers() {
    const res = await axiosInstance.get('/users')
    return res.data
  },
  async createUser(payload) {
    const res = await axiosInstance.post('/users', payload)
    return res.data
  },
  async updateUser(id, payload) {
    const res = await axiosInstance.put(`/users/${id}`, payload)
    return res.data
  },
  async deleteUser(id) {
    const res = await axiosInstance.delete(`/users/${id}`)
    return res.data
  },
  async updateMyProfile(payload) {
    const res = await axiosInstance.put('/users/profile/me', payload)
    return res.data
  },
  async deleteMyProfile() {
    const res = await axiosInstance.delete('/users/profile/me')
    return res.data
  }
}
