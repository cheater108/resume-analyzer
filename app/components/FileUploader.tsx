import { useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { formatSize } from "~/lib/utils"

interface FileUploaderProps {
    onFileSelect: (file: File | null) => void
}

const FileUploader = ({ onFileSelect }: FileUploaderProps) => {

    const onDrop = useCallback((acceptedFiles: File[]) => {
        const file = acceptedFiles[0];
        onFileSelect?.(file);
    }, [onFileSelect])

    const { getRootProps, getInputProps, acceptedFiles } = useDropzone({
        onDrop,
        multiple: false,
        accept: { 'application/pdf': ['.pdf'] },
        maxSize: 20 * 1024 * 1024
    })

    const file = acceptedFiles[0] || null;

    return (
        <div className="w-full gradient-border">
            <div {...getRootProps()}>
                <input {...getInputProps()} />
                <div className="space-y-4 cursor-pointer">
                    {file ? (
                        <div className="uploader-selected-file" onClick={(e) => e.stopPropagation()}>
                            <img src="/images/pdf.png" alt="pdf" className="size-10" />
                            <div className="flex items-center space-x-3">
                                <div>
                                    <p className="text-sm text-grey-700 font-medium truncate max-w-sx">
                                        {file.name}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        {formatSize(file.size)}
                                    </p>
                                </div>
                            </div>
                            <button className="p-2 cursor-pointer" onClick={(e) => {
                                onFileSelect?.(null);
                            }}>
                                <img src="/icons/cross.svg" alt="remove" className="h-4 w-4" />
                            </button>
                        </div>
                    ) : (
                        <div>
                            <div className="mx-auto flex flex-col items-center justify-center">
                                <img src="/icons/info.svg" alt="upload" className="size-20 mc" />
                            </div>
                            <p className="text-lg text-grey-500">
                                <span className="font-semibold">
                                    Click to Upload
                                </span> or drag and drop
                            </p>
                            <p className="text-lg text-grey-500">PDF (max 20 MB)</p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    )
}

export default FileUploader