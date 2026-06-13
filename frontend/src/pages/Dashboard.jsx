import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Plus, Link as LinkIcon, Loader2, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import UrlCard from '../components/UrlCard';

const Dashboard = () => {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [originalUrl, setOriginalUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const fetchUrls = async () => {
    try {
      const res = await axios.get('/api/urls');
      setUrls(res.data.urls);
    } catch (error) {
      toast.error('Failed to fetch URLs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setIsCreating(true);
    try {
      const payload = { originalUrl };
      if (customAlias) payload.customAlias = customAlias;
      if (expiryDate) payload.expiryDate = new Date(expiryDate).toISOString();
      
      const res = await axios.post('/api/urls', payload);
      toast.success('URL shortened successfully!');
      
      // Animate new URL into list
      setUrls([res.data, ...urls]);
      
      setOriginalUrl('');
      setCustomAlias('');
      setExpiryDate('');
    } catch (error) {
      toast.error(error.response?.data?.error || error.response?.data?.errors?.[0]?.msg || 'Failed to create URL');
    } finally {
      setIsCreating(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this URL?')) {
      try {
        await axios.delete(`/api/urls/${id}`);
        toast.success('URL deleted');
        setUrls(urls.filter(url => url.id !== id));
      } catch (error) {
        toast.error('Failed to delete URL');
      }
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="text-4xl font-bold mb-2 tracking-tight">Dashboard</h1>
        <p className="text-secondary-text text-lg">Manage your shortened URLs</p>
      </motion.div>

      {/* Create New URL Form */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="glass-panel p-6 md:p-8 mb-12 border-primary/20"
      >
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <div className="bg-primary/20 p-2 rounded-lg"><LinkIcon className="h-5 w-5 text-primary" /></div> 
          Create New Link
        </h2>
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1.5 text-secondary-text">Destination URL</label>
              <input
                type="url"
                required
                placeholder="https://your-long-url.com/something-very-long"
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                className="input-field py-3 text-lg"
              />
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1.5 text-secondary-text">Custom Alias (Optional)</label>
              <input
                type="text"
                placeholder="e.g. my-campaign"
                value={customAlias}
                onChange={(e) => setCustomAlias(e.target.value)}
                className="input-field"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1.5 text-secondary-text flex items-center gap-1">
                 <Calendar className="w-4 h-4" /> Expiration Date (Optional)
              </label>
              <input
                type="datetime-local"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="input-field"
                min={new Date().toISOString().slice(0, 16)}
              />
            </div>
            <div className="flex items-end">
              <button 
                type="submit" 
                disabled={isCreating}
                className="btn-primary w-full md:w-auto px-8 py-[10px] flex items-center justify-center gap-2 h-[42px]"
              >
                {isCreating ? <Loader2 className="animate-spin h-5 w-5" /> : <Plus className="h-5 w-5" />}
                Shorten Link
              </button>
            </div>
          </div>
        </form>
      </motion.div>

      {/* URL List */}
      <div>
        <div className="flex justify-between items-center mb-6">
           <h2 className="text-2xl font-bold">Your Links <span className="text-primary bg-primary/10 px-3 py-1 rounded-full text-sm ml-2">{urls.length}</span></h2>
        </div>
        
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin h-10 w-10 text-primary" />
          </div>
        ) : urls.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-center py-16 glass-panel border-dashed border-border"
          >
            <div className="bg-card w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
               <LinkIcon className="text-secondary-text h-8 w-8" />
            </div>
            <p className="text-text text-xl font-medium mb-2">No links found</p>
            <p className="text-secondary-text">Create your first shortened link using the form above!</p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {urls.map((url) => (
                <UrlCard key={url.id} url={url} onDelete={handleDelete} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
