import { FormEvent, useRef, useState } from 'react';
import { useStatus } from '@liveblocks/react';
import { useMutation } from 'convex/react';
import { toast } from 'sonner';

import { useDebounce } from '@/hooks/use-debounce';

import { api } from '../../../../../../convex/_generated/api';
import { Id } from '../../../../../../convex/_generated/dataModel'

import { BsCloudCheck, BsCloudSlash } from 'react-icons/bs'
import { LoaderIcon } from 'lucide-react';

interface DocumentInputProps {
    id: Id<"documents">;
    title: string;
};

const DocumentInput = ({ id, title }: DocumentInputProps) => {
    const status = useStatus();

    const [value, setValue] = useState(title);
    const [isPending, setIsPending] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    const inputRef = useRef<HTMLInputElement>(null);

    const mutate = useMutation(api.documents.updateById);

    const debounceUpdate = useDebounce((newValue: string) => {
        if (newValue === title) return;

        setIsPending(true);
        mutate({
            id: id,
            title: newValue,
        }).then(() => {
            toast.success("Document renamed successfully")
        }).catch(() => {
            toast.error("Something went wrong")
        }).finally(() => {
            setIsPending(false)
        });
    });

    const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setValue(newValue);
        debounceUpdate(newValue);
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setIsPending(true);
        mutate({
            id: id,
            title: value,
        }).then(() => {
            toast.success("Document renamed successfully");
            setIsEditing(false);
        }).catch(() => {
            toast.error("Something went wrong")
        }).finally(() => {
            setIsPending(false)
        });
    };

    const showLoader = isPending || status === "connecting" || status === "reconnecting";
    const showError = status === "disconnected";

    return (
        <div className='flex items-center gap-2'>
            {isEditing ? (
                <form
                    onSubmit={handleSubmit}
                    className='relative w-fit max-w-[50ch]'
                >
                    <span className='invisible whitespace-pre px-1.5 text-lg'>
                        {value || " "}
                    </span>
                    <input
                        ref={inputRef}
                        value={value}
                        onChange={handleOnChange}
                        onBlur={() => setIsEditing(false)}
                        className='absolute inset-0 text-lg text-black px-1.5 bg-transparent truncate'
                    />
                </form>
            ) : (
                <span
                    onClick={() => {
                        setIsEditing(true);
                        setTimeout(() => {
                            inputRef.current?.focus();
                        }, 0)
                    }}
                    className='text-lg px-1.5 cursor-pointer truncate'
                >
                    {title}
                </span>
            )}
            {!showError && !showLoader && <BsCloudCheck className='size-4 text-green-600' />}
            {showError && <BsCloudSlash className='size-4 text-rose-400' />}
            {showLoader && <LoaderIcon className='size-4 text-blue-400 animate-spin' />}
        </div>
    )
}

export default DocumentInput