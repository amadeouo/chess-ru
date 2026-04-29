import { observer } from "mobx-react-lite"
import Board from "@/components/Board";

function Chess() {
  return <Board />;
}

export default observer(Chess);