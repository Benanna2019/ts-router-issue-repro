import React from 'react'
import { useDropzone } from 'react-dropzone'

import { ActiveDropzone } from './ActiveDropzone'

interface DropzoneProps {
    children: React.ReactNode
    onUploadStarted: () => void
    onUploadComplete: (url?: string) => void
    onUploadFailed: () => void
}

interface UploadResponse {
    key: string;
    url: string;
    metadata: {
        name: string;
        size: number;
        type: string;
        uploadedAt: string;
    };
}

export function Dropzone(props: DropzoneProps) {
    const { children, onUploadComplete, onUploadStarted, onUploadFailed } = props

    async function uploadFile(file: File): Promise<string | null> {
        try {
            const formData = new FormData()
            formData.append('file', file)

            const response = await fetch('/api/images/upload', {
                method: 'POST',
                body: formData,
            })

            if (!response.ok) {
                const errorData = await response.json() as { error?: string }
                throw new Error(errorData.error || 'Upload failed')
            }

            const result: UploadResponse = await response.json()
            return result.url
        } catch (error) {
            console.error('Upload error:', error)
            return null
        }
    }

    const onDropAccepted = React.useCallback(async (acceptedFiles: File[]) => {
        onUploadStarted()

        const file = acceptedFiles[0]

        try {
            const url = await uploadFile(file)

            if (!url) {
                onUploadFailed()
                return console.error('Upload failed - no URL returned')
            }

            return onUploadComplete(url)
        } catch (error) {
            console.error('Upload process failed:', error)
            onUploadFailed()
        }
    }, [onUploadStarted, onUploadComplete, onUploadFailed])

    function onDropRejected() {
        alert('File rejected. Please ensure the file is a valid image (JPEG, PNG, GIF, or WebP) and under 3MB.')
        onUploadFailed()
    }

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDropAccepted,
        onDropRejected,
        noKeyboard: true,
        multiple: false,
        noClick: true,
        maxSize: 1000 * 1000 * 3, // 3mb
        accept: {
            'image/jpeg': [],
            'image/png': [],
            'image/gif': [],
            'image/webp': [] // Added WebP support to match your R2 validation
        },
    })

    return (
        <div {...getRootProps()}>
            <input {...getInputProps()} />
            {isDragActive ? <ActiveDropzone /> : children}
        </div>
    )
}