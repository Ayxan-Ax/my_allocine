
import { ClipLoader } from "react-spinners";
import "./spinner.css";

type Props ={
    isLoading?: boolean;
}

const Spinner = ({ isLoading = true}: Props) => {
    return (
        <>
        <div id = "load-spinner">
            <ClipLoader color="#36d7b7" loading={isLoading} size={150} aria-label="Loading Spinner" />
        </div>
        </>
    )
}

export default Spinner;