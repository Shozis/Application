import { $api, config } from "../index";

export const coderController = {
    newStr: (letter: string) => {
        return $api.post<string>('/api/encoder/', {letter});
    }
}