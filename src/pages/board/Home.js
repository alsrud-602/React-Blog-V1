import React, { useEffect, useState } from "react";
import { Form, FormControl, Pagination } from "react-bootstrap";
import BoardItem from "../../components/BoardItem";
import axios from "axios";
import { useDebounce } from "use-debounce";

const Home = () => {
  const [page, setPage] = useState(0); // 최초의 상태 : 0
  const [keyword, setKeyword] = useState(""); // 최초의 상태 : 공백
  const [debounceKeyword, setDebounceKeyword] = useDebounce(keyword, 1000);
  const [model, setModel] = useState({
    totalPage: undefined,
    number: 0, // undefined 해도 됨
    isFirst: true,
    isLast: false,
    boards: [],
  }); // 전체 데이터 컬렌셕 아님 오브젝트임 최초는 오브젝트가 아니라 [], 처음부터 제목만 가져오는게 아니라 페이징이랑 검색기능도 같이 관리하고 싶으면 {} 오브젝트로 관리

  useEffect(() => {
    apiHome();
  }, [page, debounceKeyword]);

  async function apiHome() {
    let response = await axios({
      method: "get",
      url: `http://localhost:8080?page=${page}&keyword=${keyword}`,
    });

    console.log(response.data.body.boards);
    setModel(response.data.body);
  }

  function prev() {
    setPage(page - 1);
  }
  function next() {
    setPage(page + 1);
  }

  function changeValue(e) {
    setKeyword(e.target.value);
  }

  return (
    <div>
      <Form className="d-flex mb-4" onSubmit={""}>
        <FormControl
          type="search"
          placeholder="Search"
          className="me-2"
          aria-label="Search"
          value={keyword}
          onChange={changeValue}
        />
      </Form>

      {model.boards.map((board) => (
        <BoardItem key={board.id} id={board.id} title={board.title} page={0} />
      ))}

      <br />
      <div className="d-flex justify-content-center">
        <Pagination>
          <Pagination.Item onClick={prev} disabled={model.isFirst}>
            Prev
          </Pagination.Item>

          <Pagination.Item onClick={next} disabled={model.isLast}>
            Next
          </Pagination.Item>
        </Pagination>
      </div>
    </div>
  );
};

export default Home;
