//AxiosResponse:Axios提供的Interface, 包含status、headers、config、資料data..
import axios, { type AxiosResponse } from "axios";

//Data定義
interface Todo {
  name: string;
  id: number;
  title: string;
  completed: boolean;
}

const fetchData = async () => {
  try {
    //先規定resopnse這個變數必須是AxiosResponse結構的<Todo>型別
    const resopnse: AxiosResponse<Todo> = await axios.get(
      "https://jsonplaceholder.typicode.com/todos/1",
    );
    //呼叫axios才要求其回傳<Todo[]>型別的陣列資料
    const anotherresopnse = await axios.get<Todo[]>(
      "https://jsonplaceholder.typicode.com/todos/1",
    );
    console.log(resopnse.data);
    console.log(anotherresopnse.data);
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      console.error("Axios Error", error.message);
      if (error.response) {
        console.log("Status: ", error.response.status);
        console.log("Data: ", error.response.data);
      }
    } else {
      console.error("Error", error.message);
    }
  }
};

fetchData();
