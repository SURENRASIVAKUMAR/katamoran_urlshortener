import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Check, BarChart2, Trash2, ExternalLink, Calendar, Download } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'framer-motion';

const UrlCard = ({ url, onDelete }) => {
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);
  
  const shortUrl = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/${url.shortCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadQR = () => {
    const svg = document.getElementById(`qr-${url.id}`);
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = `qrcode-${url.shortCode}.png`;
      downloadLink.href = `${pngFile}`;
      downloadLink.click();
    };
    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isExpired = url.expiryDate && new Date(url.expiryDate) < new Date();

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      whileHover={{ y: -2 }}
      className={`glass-panel p-5 group transition-all duration-300 ${isExpired ? 'opacity-60 grayscale' : 'hover:border-primary/50 hover:shadow-primary/5'}`}
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1">
            <a 
              href={shortUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xl font-bold text-primary hover:text-accent truncate flex items-center gap-2 transition-colors"
            >
              /{url.shortCode}
              <ExternalLink className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            {isExpired && (
               <span className="text-xs bg-red-500/20 text-red-500 px-2 py-1 rounded-md font-medium">Expired</span>
            )}
          </div>
          <p className="text-secondary-text text-sm truncate max-w-full font-medium" title={url.originalUrl}>
            {url.originalUrl}
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-secondary-text font-medium">
            <span className="flex items-center gap-1.5 bg-card px-2.5 py-1 rounded-md border border-border">
               <Calendar className="w-3.5 h-3.5" />
               {formatDate(url.createdAt)}
            </span>
            <span className="flex items-center gap-1.5 bg-card px-2.5 py-1 rounded-md border border-border">
              <BarChart2 className="h-3.5 w-3.5 text-blue-500" />
              <span className="text-text">{url.clicks}</span> clicks
            </span>
            {url.customAlias && (
              <span className="bg-primary/10 border border-primary/20 text-primary px-2.5 py-1 rounded-md">
                Custom Alias
              </span>
            )}
            {url.expiryDate && !isExpired && (
               <span className="flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/20 text-orange-500 px-2.5 py-1 rounded-md">
                  <Calendar className="w-3.5 h-3.5" />
                  Expires {formatDate(url.expiryDate)}
               </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto justify-end mt-4 md:mt-0">
          <motion.button 
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => setShowQR(!showQR)}
            className={`p-2.5 rounded-lg border transition-colors ${showQR ? 'bg-primary text-white border-primary' : 'bg-card text-secondary-text hover:text-text border-border hover:border-gray-500'}`}
            title="Toggle QR Code"
          >
            QR
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={handleCopy}
            className="p-2.5 bg-card text-secondary-text hover:text-text rounded-lg border border-border hover:border-gray-500 transition-colors"
            title="Copy URL"
          >
            {copied ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
          </motion.button>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              to={`/analytics/${url.id}`}
              className="p-2.5 bg-card text-secondary-text hover:text-primary rounded-lg border border-border hover:border-primary/50 transition-colors inline-block"
              title="Analytics"
            >
              <BarChart2 className="h-5 w-5" />
            </Link>
          </motion.div>
          <motion.button 
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => onDelete(url.id)}
            className="p-2.5 bg-card text-secondary-text hover:text-red-500 rounded-lg border border-border hover:border-red-500/50 transition-colors"
            title="Delete"
          >
            <Trash2 className="h-5 w-5" />
          </motion.button>
        </div>
      </div>
      
      <AnimatePresence>
        {showQR && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-6 p-6 bg-white rounded-xl flex flex-col items-center inline-block w-fit mx-auto md:mx-0 shadow-inner border border-gray-200">
              <QRCodeSVG id={`qr-${url.id}`} value={shortUrl} size={160} level="H" includeMargin={true} />
              <button 
                 onClick={downloadQR}
                 className="mt-4 flex items-center gap-2 text-sm text-gray-600 hover:text-primary font-medium transition-colors"
              >
                 <Download className="w-4 h-4" /> Download PNG
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default UrlCard;
