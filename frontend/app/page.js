'use client'; // This is a client-side component

import { useState, useEffect } from 'react';
import axios from 'axios';
import { Play, CheckCircle, Clock, AlertCircle, RefreshCw } from 'lucide-react';

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Form State
  const [taskName, setTaskName] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [payload, setPayload] = useState('{"email": "test@example.com"}');

  // 1. Fetch Jobs from Backend
  const fetchJobs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/jobs');
      setJobs(res.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  };

  // Load jobs when page opens
  useEffect(() => {
    fetchJobs();
    // Optional: Auto-refresh every 5 seconds to check for updates
    const interval = setInterval(fetchJobs, 5000);
    return () => clearInterval(interval);
  }, []);

  // 2. Create a New Job
  const createJob = async (e) => {
    e.preventDefault();
    if (!taskName) return alert('Task Name is required');

    try {
      await axios.post('http://localhost:5000/jobs', {
        taskName,
        priority,
        payload: JSON.parse(payload) // Ensure it's valid JSON
      });
      
      // Reset form and refresh list
      setTaskName('');
      fetchJobs(); 
    } catch (error) {
      alert('Invalid JSON Payload or Server Error');
    }
  };

  // 3. Run a Job
  const runJob = async (id) => {
    try {
      // Optimistic UI update (make it look instant)
      setJobs(jobs.map(job => job.id === id ? { ...job, status: 'running' } : job));
      
      await axios.post(`http://localhost:5000/run-job/${id}`);
      // The backend will handle the delay and webhook. 
      // Our auto-refresh (setInterval) will catch the "completed" status later.
    } catch (error) {
      console.error('Error running job:', error);
      alert('Failed to run job');
    }
  };

  // Helper for Status Colors
  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'running': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">🚀 Job Scheduler Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: CREATE JOB FORM */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-fit">
            <h2 className="text-xl font-semibold mb-4">Create New Job</h2>
            <form onSubmit={createJob} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Task Name</label>
                <input 
                  type="text" 
                  value={taskName}
                  onChange={(e) => setTaskName(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-black"
                  placeholder="e.g. Send Email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Priority</label>
                <select 
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm text-black"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Payload (JSON)</label>
                <textarea 
                  value={payload}
                  onChange={(e) => setPayload(e.target.value)}
                  rows={4}
                  className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm font-mono text-sm text-black"
                />
              </div>

              <button 
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
              >
                Create Job
              </button>
            </form>
          </div>

          {/* RIGHT COLUMN: JOB LIST */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                <h2 className="text-xl font-semibold">Job Queue</h2>
                <button onClick={fetchJobs} className="text-gray-500 hover:text-blue-600">
                  <RefreshCw size={20} />
                </button>
              </div>
              
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Task</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {jobs.map((job) => (
                    <tr key={job.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">#{job.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{job.taskName}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                          ${job.priority === 'High' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                          {job.priority}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(job.status)}`}>
                          {job.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        {job.status === 'pending' && (
                          <button 
                            onClick={() => runJob(job.id)}
                            className="text-blue-600 hover:text-blue-900 flex items-center gap-1"
                          >
                            <Play size={16} /> Run
                          </button>
                        )}
                        {job.status === 'completed' && (
                          <span className="text-green-600 flex items-center gap-1">
                            <CheckCircle size={16} /> Done
                          </span>
                        )}
                        {job.status === 'running' && (
                          <span className="text-blue-500 flex items-center gap-1 animate-pulse">
                            <Clock size={16} /> Running...
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {jobs.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-6 py-4 text-center text-sm text-gray-500">
                        No jobs found. Create one to get started!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}