import { exec } from "node:child_process";

export const notify = (title: string, body: string) => {

    switch(process.platform) {
        case "win32":
            exec(`powershell -Command "[Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType=WindowsRuntime] | Out-Null; $template = [Windows.UI.Notifications.ToastTemplateType]::ToastText02; $xml = [Windows.UI.Notifications.ToastNotificationManager]::GetTemplateContent($template); $xml.GetElementsByTagName('text')[0].AppendChild($xml.CreateTextNode('${title}')); $xml.GetElementsByTagName('text')[1].AppendChild($xml.CreateTextNode('${body}')); $toast = [Windows.UI.Notifications.ToastNotification]::new($xml); [Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier('Pomodoro').Show($toast)"`)
        break
        case "linux":
            exec(`notify-send "${title}" "${body}"`);
        break
        case "darwin":
            exec(`osascript -e 'display notification "${body}" with title "${title}"'`);
        break

}}