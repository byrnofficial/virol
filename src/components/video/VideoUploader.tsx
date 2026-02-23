'use client'

import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Upload, X, Film, Check } from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'

interface VideoUploaderProps {
  onUpload: (file: File) => void
  onClear: () => void
}

export function VideoUploader({ onUpload, onClear }: VideoUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile && droppedFile.type.startsWith('video/')) {
      handleFile(droppedFile)
    }
  }, [])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      handleFile(selectedFile)
    }
  }, [])

  const handleFile = (selectedFile: File) => {
    setFile(selectedFile)
    const url = URL.createObjectURL(selectedFile)
    setPreview(url)
    onUpload(selectedFile)
  }

  const handleClear = () => {
    if (preview) {
      URL.revokeObjectURL(preview)
    }
    setFile(null)
    setPreview(null)
    onClear()
  }

  return (
    <div className="w-full">
      {!file ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300
            ${isDragging 
              ? 'border-cyan-500 bg-cyan-500/10 scale-[1.02]' 
              : 'border-cyan-500/30 hover:border-cyan-500/50 bg-[#12121a]/50'
            }
          `}
        >
          <input
            type="file"
            accept="video/*"
            onChange={handleFileInput}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          
          <motion.div
            animate={{ y: isDragging ? -10 : 0 }}
            className="flex flex-col items-center gap-4"
          >
            <div className={`
              w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-300
              ${isDragging 
                ? 'bg-cyan-500 shadow-[0_0_30px_rgba(0,245,255,0.5)]' 
                : 'bg-gradient-to-br from-cyan-500/20 to-purple-600/20'
              }
            `}>
              <Upload className={`w-10 h-10 ${isDragging ? 'text-black' : 'text-cyan-400'}`} />
            </div>
            
            <div>
              <p className="text-lg font-medium text-white mb-1">
                {isDragging ? 'Drop your video here' : 'Drag & drop your video'}
              </p>
              <p className="text-sm text-gray-500">
                or click to browse (MP4, MOV, AVI up to 2GB)
              </p>
            </div>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative rounded-2xl overflow-hidden bg-[#12121a] border border-cyan-500/20"
        >
          {preview && (
            <video
              src={preview}
              className="w-full aspect-video object-cover"
              controls
            />
          )}
          
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/20 border border-green-500/30 rounded-lg">
              <Check className="w-4 h-4 text-green-400" />
              <span className="text-sm text-green-400">Uploaded</span>
            </div>
            <button
              onClick={handleClear}
              className="p-2 bg-red-500/20 border border-red-500/30 rounded-lg hover:bg-red-500/30 transition-colors"
            >
              <X className="w-4 h-4 text-red-400" />
            </button>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
            <div className="flex items-center gap-3">
              <Film className="w-5 h-5 text-cyan-400" />
              <div>
                <p className="text-sm font-medium text-white">{file.name}</p>
                <p className="text-xs text-gray-400">
                  {(file.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}