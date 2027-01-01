import { faSpaceAwesome } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export const ScrollToTop = () =>
    <a href="#introScreen" title="Back to top" aria-label="Back to top" className="inline-block">
        <FontAwesomeIcon icon={faSpaceAwesome} size="4x"
            className="hover:rocketBounce p-5 dark:drop-shadow-2xl-dark drop-shadow-2xl-light" />
    </a>
