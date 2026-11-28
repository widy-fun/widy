import { getAlertFromMessage, IClientMessage } from "@widy/sdk";

const getAlert = ({ message }: { message: IClientMessage }) => {
	const urlParams = new URLSearchParams(window.location.search);
	const group_id = urlParams.get("group_id");
	let alert = getAlertFromMessage(message);
	if (group_id !== alert?.group_id) {
		return;
	}
	return alert;
};
export default getAlert;
