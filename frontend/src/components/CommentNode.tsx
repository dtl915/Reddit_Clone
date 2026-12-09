import { useState } from "react";
import { CommentCard } from "./CommentCard";
import { CommentForm } from "./CommentForm";
import type { Comment } from "../types";
import { useAuth } from "../auth/useAuth";
import { useLocation, useNavigate } from "react-router-dom";

interface CommentNodeProp {
    comment: Comment;
    addComment: (comment: Comment) => void;
}

export function CommentNode({ comment, addComment }: CommentNodeProp) {
    const [replying, setReplying] = useState<boolean>(false);
    const { user, status } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    return <div>
        <CommentCard comment={comment} />
        <button type="button" className="text-xs text-gray-500 hover:text-gray-800 hover:underline mt-1" onClick={() => {
            if (!user) {
                navigate("/auth/login", { state: { from: location.pathname } });
            } else {
                setReplying(true);
            }
        }} disabled={replying || status === "loading"}>
            Reply
        </button>
        {
            replying && <CommentForm
                postId={comment.post_id}
                parentId={comment.id}
                onCreated={(created: Comment) => {
                    addComment(created);
                    setReplying(false);
                }}
                onCancel={() => setReplying(false)} />
        }
    </div>
}