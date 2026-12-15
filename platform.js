// Keep clipboard writes working inside the Android client as well as in browsers.
export function isAndroidApp(){return typeof globalThis.MasariAndroid?.copyText==='function'}
export async function copyText(value){
 if(isAndroidApp()){globalThis.MasariAndroid.copyText(String(value));return}
 await globalThis.navigator.clipboard.writeText(String(value));
}
