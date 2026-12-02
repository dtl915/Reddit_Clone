import type { Comment } from "../types";
import { parseUtc } from "../utils/formatDate";
import { CommentCard } from "./CommentCard";
export function CommentList({ comments }: { comments: Comment[] }) {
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

    const constructCommentList = (currId: number): Comment[] => {
        const currComment = commentDict.get(currId);
        if (!currComment) {
            throw new Error("comment doesn't exist");
        }
        let list = [currComment];
        const children = commentTree.get(currId);
        if (children !== undefined) {
            for (const comment of children) {
                list = list.concat(constructCommentList(comment));
            }
        }
        return list;
    }

    let commentList: Comment[] = [];
    for (const comment of rootComments) {
        commentList = commentList.concat(constructCommentList(comment.id));
    }

    return <div>
        {commentList.map((comment) => <div>
            <CommentCard comment={comment} />
        </div>)}
    </div>

}

