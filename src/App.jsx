import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { CircleCheck, Edit, Trash, Info, X, Plus, Search } from 'lucide-react'
import {
  deleteUser,
  addUser,
  editUser,
  toggleStatus,
  setInfo,
  setEditUser,
  clearEdit,
  clearInfo
} from "./reducers/todoSlice"

const App = () => {
  const { data, selectedUser, editUser: editUserData } = useSelector((state) => state.counter)
  const dispatch = useDispatch()
  const [addUserModal, setAddUserModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  const handleAdd = (e) => {
    e.preventDefault()
    const name = e.target.addName.value.trim()
    const description = e.target.addDescription.value.trim()
    if (!name || !description) return
    const newUser = {
      id: Date.now(),
      name,
      description,
      status: e.target.addStatus.value === "true",
    }
    dispatch(addUser(newUser))
    setAddUserModal(false)
    e.target.reset()
  }

  const handleEdit = (e) => {
    e.preventDefault()
    const name = e.target.editName.value.trim()
    const description = e.target.editDescription.value.trim()
    if (!name || !description) return
    dispatch(editUser({
      id: editUserData.id,
      name,
      description,
      status: e.target.editStatus.value === "true"
    }))
    dispatch(clearEdit())
  }

  const filteredData = data.filter((u) =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Header and Search */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <button 
            onClick={() => setAddUserModal(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Plus size={20} />
            Add User
          </button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Users List */}
      <div className="max-w-4xl mx-auto space-y-4">
        {filteredData.map((element) => (
          <div key={element.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-xl font-semibold text-gray-900">{element.name}</h2>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    element.status 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {element.status ? "ACTIVE" : "INACTIVE"}
                  </span>
                </div>
                <p className="text-gray-600">{element.description}</p>
              </div>
              
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => dispatch(toggleStatus(element.id))}
                  className={`p-2 rounded-lg transition-colors ${
                    element.status 
                      ? 'bg-green-100 hover:bg-green-200 text-green-700' 
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                  title={element.status ? "Deactivate" : "Activate"}
                >
                  <CircleCheck size={18} />
                </button>
                
                <button 
                  onClick={() => dispatch(setEditUser(element))}
                  className="p-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors"
                  title="Edit"
                >
                  <Edit size={18} />
                </button>
                
                <button 
                  onClick={() => dispatch(setInfo(element.id))}
                  className="p-2 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg transition-colors"
                  title="Info"
                >
                  <Info size={18} />
                </button>
                
                <button 
                  onClick={() => dispatch(deleteUser(element.id))}
                  className="p-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
                  title="Delete"
                >
                  <Trash size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {filteredData.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search size={48} className="mx-auto" />
            </div>
            <p className="text-gray-500 text-lg">No users found</p>
            <p className="text-gray-400">Try adjusting your search or add a new user</p>
          </div>
        )}
      </div>

      {/* Edit User Modal */}
      {editUserData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Edit User</h2>
              <button 
                onClick={() => dispatch(clearEdit())}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleEdit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input 
                  name="editName" 
                  defaultValue={editUserData.name}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <input 
                  name="editDescription" 
                  defaultValue={editUserData.description}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select 
                  name="editStatus" 
                  defaultValue={editUserData.status ? "true" : "false"}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="true">Active</option>
                  <option value="false">Inactive</option>
                </select>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button 
                  type="button" 
                  onClick={() => dispatch(clearEdit())}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* User Info Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">User Information</h2>
              <button 
                onClick={() => dispatch(clearInfo())}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <span className="block text-sm font-medium text-gray-700">Name</span>
                <p className="text-gray-900 text-lg">{selectedUser.name}</p>
              </div>
              
              <div>
                <span className="block text-sm font-medium text-gray-700">Status</span>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  selectedUser.status 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {selectedUser.status ? "ACTIVE" : "INACTIVE"}
                </span>
              </div>
              
              <div>
                <span className="block text-sm font-medium text-gray-700">Description</span>
                <p className="text-gray-600">{selectedUser.description}</p>
              </div>
            </div>
            
            <div className="pt-6">
              <button 
                onClick={() => dispatch(clearInfo())}
                className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {addUserModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Add New User</h2>
              <button 
                onClick={() => setAddUserModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input 
                  name="addName" 
                  placeholder="Enter user name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <input 
                  name="addDescription" 
                  placeholder="Enter description"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select 
                  name="addStatus"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="true">Active</option>
                  <option value="false">Inactive</option>
                </select>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button 
                  type="button" 
                  onClick={() => setAddUserModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App