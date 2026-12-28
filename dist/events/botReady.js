import { createEvent } from "seyfert";
export default createEvent({
    data: {
        name: "botReady",
        once: true
    },
    run: () => { }
});
