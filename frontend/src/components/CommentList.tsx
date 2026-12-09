import type { JSX } from "react";
import type { Comment } from "../types";
import { parseUtc } from "../utils/formatDate";
import { CommentNode } from "./CommentNode";
interface CommentListProp {
    comments: Comment[];
    addComment: (comment: Comment) => void;
}
export function CommentList({ comments, addComment }: CommentListProp) {
    const commentTree = new Map<number, number[]>();
    const commentDict = new Map<number, Comment>();
    const rootComments: Comment[] = [];
    for (const comment of comments) {
        commentDict.set(comment.id, comment);
        if (comment.parent_id === null) {
            rootComments.push(comment)
        } else {
            let children = commentTree.get(comment.parent_id);
            if (children === undefined) {
                children = [];
            }
            children.push(comment.id)
            commentTree.set(comment.parent_id, children);
        }
    }
    rootComments.sort((comment1: Comment, comment2: Comment) => {
        return parseUtc(comment1.created_at).getTime() - parseUtc(comment2.created_at).getTime();
    })

    const constructCommentList = (currId: number): JSX.Element => {
        const currComment = commentDict.get(currId);
        if (!currComment) {
            throw new Error("comment doesn't exist");
        }
        const children = commentTree.get(currId);
        return <div key={currId}>
            <CommentNode comment={currComment} addComment={addComment} />
            {children === undefined ? null : <div className="ml-4 border-l pl-3">{children.map((id) => constructCommentList(id))}</div>}
        </div>;
    }

    return <div>
        {rootComments.map((comment) => constructCommentList(comment.id))}
    </div>

}

