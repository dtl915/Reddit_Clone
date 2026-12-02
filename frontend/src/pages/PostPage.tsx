import { useParams } from "react-router-dom";
import { PostDetail } from "../components/PostDetail";
import { NotFound } from "./NotFound";
export function PostPage() {
    const { id } = useParams();
    const idNum = Number(id);
    if (!(Number.isInteger(idNum) && idNum > 0)) {
        return <NotFound />;
    }
    return <div>
        <PostDetail key={idNum} postId={idNum} />
    </div>
}