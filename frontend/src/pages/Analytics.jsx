import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend
} from 'recharts';
import { ArrowLeft, Loader2, MousePointerClick, Calendar, Globe } from 'lucide-react';
import { toast } from 'react-hot-toast';

const COLORS = ['#8B5CF6', '#A855F7', '#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

const Analytics = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await axios.get(`/api/analytics/${id}`);
        setData(res.data);
      } catch (error) {
        toast.error('Failed to load analytics');
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loader2 className="animate-spin h-10 w-10 text-primary" />
      </div>
    );
  }

  if (!data) return <div className="text-center py-10">Data not found.</div>;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-secondary-text hover:text-white mb-4 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold">Link Analytics</h1>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-panel p-6 flex items-center gap-4">
          <div className="bg-primary/20 p-4 rounded-xl">
            <MousePointerClick className="h-8 w-8 text-primary" />
          </div>
          <div>
            <p className="text-secondary-text text-sm font-medium">Total Clicks</p>
            <p className="text-3xl font-bold">{data.totalClicks}</p>
          </div>
        </div>
        <div className="glass-panel p-6 flex items-center gap-4">
          <div className="bg-blue-500/20 p-4 rounded-xl">
            <Calendar className="h-8 w-8 text-blue-500" />
          </div>
          <div>
            <p className="text-secondary-text text-sm font-medium">Last Visited</p>
            <p className="text-lg font-bold">
              {data.lastVisited ? new Date(data.lastVisited).toLocaleDateString() : 'Never'}
            </p>
          </div>
        </div>
        <div className="glass-panel p-6 flex items-center gap-4">
          <div className="bg-emerald-500/20 p-4 rounded-xl">
            <Globe className="h-8 w-8 text-emerald-500" />
          </div>
          <div>
            <p className="text-secondary-text text-sm font-medium">Unique Browsers</p>
            <p className="text-3xl font-bold">{data.browsers.length}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Click Trends */}
        <div className="glass-panel p-6 lg:col-span-2">
          <h3 className="text-xl font-semibold mb-6">Click Trends (Last 30 Days)</h3>
          <div className="h-72">
            {data.trends.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.trends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2D2D3B" />
                  <XAxis dataKey="date" stroke="#A1A1AA" />
                  <YAxis stroke="#A1A1AA" allowDecimals={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#16161E', borderColor: '#2D2D3B', borderRadius: '8px' }}
                  />
                  <Line type="monotone" dataKey="clicks" stroke="#8B5CF6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-secondary-text">No trend data available yet.</div>
            )}
          </div>
        </div>

        {/* Browser Distribution */}
        <div className="glass-panel p-6">
          <h3 className="text-xl font-semibold mb-6">Browsers</h3>
          <div className="h-64">
            {data.browsers.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.browsers}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {data.browsers.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#16161E', borderColor: '#2D2D3B' }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-secondary-text">No browser data.</div>
            )}
          </div>
        </div>

        {/* Device Distribution */}
        <div className="glass-panel p-6">
          <h3 className="text-xl font-semibold mb-6">Devices</h3>
          <div className="h-64">
             {data.devices.length > 0 ? (
               <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.devices} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2D2D3B" horizontal={false} />
                  <XAxis type="number" stroke="#A1A1AA" allowDecimals={false} />
                  <YAxis dataKey="name" type="category" stroke="#A1A1AA" width={80} />
                  <Tooltip contentStyle={{ backgroundColor: '#16161E', borderColor: '#2D2D3B' }} cursor={{fill: '#1F1F2E'}} />
                  <Bar dataKey="count" fill="#A855F7" radius={[0, 4, 4, 0]} barSize={30}>
                    {data.devices.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
             ) : (
               <div className="h-full flex items-center justify-center text-secondary-text">No device data.</div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
