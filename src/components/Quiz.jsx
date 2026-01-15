import React, { useEffect, useState } from "react";
import Results from "./Results";

const quizData = [
  {
    question: "Thuật toán nào sau đây có độ phức tạp thời gian tốt nhất trong trường hợp trung bình cho việc sắp xếp một mảng?",
    options: [
      "Sắp xếp chọn (Selection Sort)",
      "Sắp xếp chèn (Insertion Sort)",
      "Sắp xếp nhanh (Quick Sort)",
      "Sắp xếp nổi bọt (Bubble Sort)"
    ],
    answer: "Sắp xếp nhanh (Quick Sort)",
  },
  {
    question: "Thuật toán nào sử dụng phương pháp chia để trị (Divide and Conquer)?",
    options: [
      "Sắp xếp nổi bọt (Bubble Sort)",
      "Sắp xếp trộn (Merge Sort)",
      "Sắp xếp chọn (Selection Sort)",
      "Sắp xếp chèn (Insertion Sort)"
    ],
    answer: "Sắp xếp trộn (Merge Sort)",
  },
  {
    question: "Trong trường hợp tệ nhất, độ phức tạp thời gian của thuật toán tìm kiếm nhị phân là bao nhiêu?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
    answer: "O(log n)",
  },
  {
    question: "Độ phức tạp thời gian của thuật toán Dijkstra dùng để tìm đường đi ngắn nhất trong đồ thị không có cạnh âm là gì?",
    options: ["O(V^2)", "O(E + V log V)", "O(V^3)", "O(E^2)"],
    answer: "O(E + V log V)",
  },
  {
    question: "Độ phức tạp thời gian của thuật toán Floyd-Warshall là bao nhiêu?",
    options: ["O(V + E)", "O(V^3)", "O(V^2 log V)", "O(E log V)"],
    answer: "O(V^3)",
  },
  {
    question: "Thuật toán nào sau đây không phải là thuật toán sắp xếp?",
    options: [
      "Thuật toán Kruskal",
      "Thuật toán Merge Sort",
      "Thuật toán Heap Sort",
      "Thuật toán Quick Sort"
    ],
    answer: "Thuật toán Kruskal",
  },
  {
    question: "Kỹ thuật \"Greedy\" được áp dụng trong thuật toán nào sau đây?",
    options: [
      "Sắp xếp trộn (Merge Sort)",
      "Thuật toán Dijkstra",
      "Thuật toán Quick Sort",
      "Thuật toán Floyd-Warshall"
    ],
    answer: "Thuật toán Dijkstra",
  },
  {
    question: "Đối với một mảng có kích thước n, độ phức tạp trung bình của thuật toán sắp xếp chèn (Insertion Sort) là bao nhiêu?",
    options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
    answer: "O(n^2)",
  },
  {
    question: "Thuật toán Prim được sử dụng để làm gì?",
    options: [
      "Tìm cây khung nhỏ nhất (Minimum Spanning Tree)",
      "Tìm đường đi ngắn nhất",
      "Sắp xếp một mảng",
      "Tìm kiếm trong một cây nhị phân"
    ],
    answer: "Tìm cây khung nhỏ nhất (Minimum Spanning Tree)",
  },
  {
    question: "Phát biểu nào sau đây về thuật toán Quick Sort là đúng?",
    options: [
      "Độ phức tạp trung bình là O(n log n)",
      "Luôn luôn chọn phần tử đầu tiên làm pivot",
      "Không sử dụng đệ quy",
      "Không cần bộ nhớ bổ sung ngoài mảng đầu vào"
    ],
    answer: "Độ phức tạp trung bình là O(n log n)",
  },
  {
    question: "Thuật toán nào sau đây được sử dụng để tìm đường đi ngắn nhất từ một nguồn đến tất cả các đích trong một đồ thị có trọng số dương?",
    options: [
      "Thuật toán Kruskal",
      "Thuật toán Bellman-Ford",
      "Thuật toán Dijkstra",
      "Thuật toán Prim"
    ],
    answer: "Thuật toán Dijkstra",
  },
  {
    question: "Trong kỹ thuật lập trình động (Dynamic Programming), giá trị của bài toán con được lưu trữ để làm gì?",
    options: [
      "Tăng độ phức tạp thời gian",
      "Tối ưu hóa không gian bộ nhớ",
      "Tránh tính toán lại",
      "Giảm số lượng bài toán con"
    ],
    answer: "Tránh tính toán lại",
  },
  {
    question: "Độ phức tạp thời gian của thuật toán tìm kiếm tuyến tính (Linear Search) trong trường hợp tệ nhất là bao nhiêu?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: "O(n)",
  },
  {
    question: "Trong cây nhị phân tìm kiếm (Binary Search Tree), thao tác nào sau đây có độ phức tạp trung bình là O(log n)?",
    options: [
      "Thêm một phần tử",
      "Xóa một phần tử",
      "Tìm kiếm một phần tử",
      "Tất cả các thao tác trên"
    ],
    answer: "Tất cả các thao tác trên",
  },
  {
    question: "Thuật toán nào sau đây được sử dụng để phát hiện chu trình trong đồ thị?",
    options: [
      "Thuật toán DFS (Depth-First Search)",
      "Thuật toán BFS (Breadth-First Search)",
      "Thuật toán Bellman-Ford",
      "Thuật toán Dijkstra"
    ],
    answer: "Thuật toán DFS (Depth-First Search)",
  },
  {
    question: "Thuật toán sắp xếp nào sau đây có độ phức tạp thời gian là O(n log n) trong cả trường hợp tốt nhất, trung bình và tệ nhất?",
    options: [
      "Sắp xếp trộn (Merge Sort)",
      "Sắp xếp nhanh (Quick Sort)",
      "Sắp xếp chọn (Selection Sort)",
      "Sắp xếp chèn (Insertion Sort)"
    ],
    answer: "Sắp xếp trộn (Merge Sort)",
  },
  {
    question: "Thuật toán nào sau đây không phải là thuật toán tìm kiếm?",
    options: [
      "Thuật toán tìm kiếm nhị phân (Binary Search)",
      "Thuật toán BFS (Breadth-First Search)",
      "Thuật toán DFS (Depth-First Search)",
      "Thuật toán Heap Sort"
    ],
    answer: "Thuật toán Heap Sort",
  },
  {
    question: "Trong lập trình động (Dynamic Programming), thuật toán nào sau đây được sử dụng để giải bài toán ba lô (Knapsack Problem)?",
    options: [
      "Thuật toán tham lam (Greedy Algorithm)",
      "Thuật toán nhánh và cận (Branch and Bound)",
      "Kỹ thuật chia để trị (Divide and Conquer)",
      "Bảng nhớ (Memoization)"
    ],
    answer: "Bảng nhớ (Memoization)",
  },
  {
    question: "Độ phức tạp không gian của thuật toán Merge Sort là bao nhiêu?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: "O(n)",
  },
  {
    question: "Thuật toán nào sau đây được sử dụng để tìm cây khung nhỏ nhất trong đồ thị sử dụng đệ quy?",
    options: [
      "Thuật toán Kruskal",
      "Thuật toán Prim",
      "Thuật toán DFS",
      "Thuật toán Bellman-Ford"
    ],
    answer: "Thuật toán Prim",
  },
  {
    question: "Thuật toán nào sau đây không sử dụng kỹ thuật chia để trị (Divide and Conquer)?",
    options: [
      "Thuật toán Quick Sort",
      "Thuật toán Merge Sort",
      "Thuật toán Heap Sort",
      "Thuật toán Binary Search"
    ],
    answer: "Thuật toán Heap Sort",
  },
  {
    question: "Độ phức tạp thời gian của thuật toán Quick Sort trong trường hợp tệ nhất là bao nhiêu?",
    options: ["O(n log n)", "O(n^2)", "O(n)", "O(log n)"],
    answer: "O(n^2)",
  },
  {
    question: "Trong kỹ thuật chia để trị (Divide and Conquer), bước nào là quan trọng nhất để đảm bảo hiệu quả của thuật toán?",
    options: [
      "Chia bài toán thành các bài toán con nhỏ hơn",
      "Giải quyết từng bài toán con độc lập",
      "Kết hợp kết quả của các bài toán con",
      "Tất cả các bước trên"
    ],
    answer: "Tất cả các bước trên",
  },
  {
    question: "Thuật toán Strassen dùng để làm gì?",
    options: [
      "Sắp xếp một mảng",
      "Nhân hai ma trận",
      "Tìm đường đi ngắn nhất trong đồ thị",
      "Tìm cây khung nhỏ nhất"
    ],
    answer: "Nhân hai ma trận",
  },
  {
    question: "Thuật toán nào sau đây sử dụng phương pháp chia để trị để giải bài toán biến đổi Fourier nhanh (Fast Fourier Transform - FFT)?",
    options: ["Radix Sort", "Bubble Sort", "FFT", "Bucket Sort"],
    answer: "FFT",
  },
  {
    question: "Độ phức tạp thời gian của thuật toán Merge Sort trong trường hợp tệ nhất là bao nhiêu?",
    options: ["O(n log n)", "O(n^2)", "O(n)", "O(log n)"],
    answer: "O(n log n)",
  },
  {
    question: "Trong thuật toán Quick Sort, yếu tố nào được chọn để phân chia mảng thành hai phần?",
    options: [
      "Giá trị nhỏ nhất trong mảng",
      "Giá trị lớn nhất trong mảng",
      "Pivot",
      "Phần tử ở giữa mảng"
    ],
    answer: "Pivot",
  },
  {
    question: "Kỹ thuật chia để trị có thể được áp dụng để giải bài toán nào sau đây?",
    options: [
      "Tìm kiếm nhị phân",
      "Sắp xếp nhanh (Quick Sort)",
      "Sắp xếp trộn (Merge Sort)",
      "Tất cả các câu trên"
    ],
    answer: "Tất cả các câu trên",
  },
  {
    question: "Đối với một mảng có kích thước n, thuật toán Binary Search chia mảng thành các phần nhỏ hơn với kích thước nào sau mỗi lần lặp?",
    options: ["n/4", "n/3", "n/2", "n-1"],
    answer: "n/2",
  },
  {
    question: "Thuật toán nào sau đây sử dụng kỹ thuật chia để trị để tìm đường đi ngắn nhất trong đồ thị có trọng số?",
    options: [
      "Thuật toán Dijkstra",
      "Thuật toán Floyd-Warshall",
      "Thuật toán Bellman-Ford",
      "Thuật toán không có kỹ thuật chia để trị"
    ],
    answer: "Thuật toán không có kỹ thuật chia để trị",
  },
  {
    question: "Thuật toán nào sau đây sử dụng kỹ thuật chia để trị để tìm bội chung nhỏ nhất (LCM) của hai số nguyên lớn?",
    options: [
      "Thuật toán Euclid",
      "Thuật toán Quick Sort",
      "Thuật toán Karatsuba",
      "Thuật toán FFT"
    ],
    answer: "Thuật toán Karatsuba",
  },
  {
    question: "Trong thuật toán Merge Sort, quá trình \"kết hợp\" hai mảng con đã sắp xếp lại với nhau có độ phức tạp là bao nhiêu?",
    options: ["O(n)", "O(n log n)", "O(log n)", "O(n^2)"],
    answer: "O(n)",
  },
  {
    question: "Thuật toán nào sau đây được cải tiến từ thuật toán Karatsuba để nhân hai số lớn nhanh hơn?",
    options: [
      "Thuật toán Toom-Cook",
      "Thuật toán Strassen",
      "Thuật toán FFT",
      "Thuật toán Quick Sort"
    ],
    answer: "Thuật toán Toom-Cook",
  },
  {
    question: "Thuật toán nào sau đây không phải là ứng dụng của kỹ thuật chia để trị?",
    options: [
      "Tìm điểm gần nhất trong tập hợp các điểm (Closest Pair Problem)",
      "Tìm bội chung nhỏ nhất (LCM) của hai số",
      "Tìm số nghịch đảo của một số nguyên",
      "Giải phương trình đa thức bằng cách phân tích thành nhân tử (Polynomial Factorization)"
    ],
    answer: "Tìm bội chung nhỏ nhất (LCM) của hai số",
  },
  {
    question: "Kỹ thuật chia để trị thường không hiệu quả đối với bài toán nào sau đây?",
    options: [
      "Tìm kiếm tuần tự trong mảng",
      "Tìm kiếm nhị phân trong mảng đã sắp xếp",
      "Sắp xếp nhanh (Quick Sort)",
      "Sắp xếp trộn (Merge Sort)"
    ],
    answer: "Tìm kiếm tuần tự trong mảng",
  },
  {
    question: "Đối với thuật toán sắp xếp nhanh (Quick Sort), việc chọn pivot ngẫu nhiên giúp giảm thiểu vấn đề nào?",
    options: [
      "Độ phức tạp không gian",
      "Độ phức tạp thời gian trong trường hợp tệ nhất",
      "Độ phức tạp thời gian trung bình",
      "Tăng độ phức tạp của thuật toán"
    ],
    answer: "Độ phức tạp thời gian trong trường hợp tệ nhất",
  },
  {
    question: "Trong giải thuật chia để trị, việc kết hợp kết quả từ các bài toán con thường khó khăn nhất đối với bài toán nào sau đây?",
    options: [
      "Sắp xếp trộn (Merge Sort)",
      "Tìm điểm gần nhất trong tập hợp các điểm (Closest Pair Problem)",
      "Tìm kiếm nhị phân",
      "Nhân hai số nguyên lớn"
    ],
    answer: "Tìm điểm gần nhất trong tập hợp các điểm (Closest Pair Problem)",
  },
  {
    question: "Thuật toán nào sau đây sử dụng phương pháp chia để trị để giải bài toán tìm dãy con tăng dài nhất (Longest Increasing Subsequence - LIS)?",
    options: [
      "Thuật toán tham lam (Greedy Algorithm)",
      "Thuật toán lập trình động (Dynamic Programming)",
      "Thuật toán nhánh và cận (Branch and Bound)",
      "Không có thuật toán nào"
    ],
    answer: "Không có thuật toán nào",
  },
  {
    question: "Trong bài toán \"Tìm dãy con có tổng lớn nhất\" (Maximum Subarray Problem), việc sử dụng phương pháp chia để trị sẽ phân chia bài toán như thế nào?",
    options: [
      "Tìm dãy con có tổng lớn nhất trong mỗi nửa và dãy con có thể nằm giữa hai nửa",
      "Tìm dãy con có tổng lớn nhất trong mảng con ở giữa",
      "Tìm dãy con có tổng lớn nhất trong dãy con chứa phần tử đầu tiên",
      "Tìm dãy con có tổng lớn nhất trong dãy con chứa phần tử cuối cùng"
    ],
    answer: "Tìm dãy con có tổng lớn nhất trong mỗi nửa và dãy con có thể nằm giữa hai nửa",
  },
  {
    question: "Thuật toán nào sau đây có thể sử dụng phương pháp chia để trị để giải quyết bài toán tìm đường đi ngắn nhất giữa mọi cặp đỉnh trong đồ thị (All-Pairs Shortest Path)?",
    options: [
      "Thuật toán Dijkstra",
      "Thuật toán Floyd-Warshall",
      "Thuật toán Johnson",
      "Không có thuật toán nào"
    ],
    answer: "Không có thuật toán nào",
  },
  {
    question: "Bài toán nào sau đây không thể được giải quyết hiệu quả bằng quy hoạch động (Dynamic Programming)?",
    options: [
      "Bài toán con ếch nhảy (Frog Jump Problem)",
      "Bài toán tìm dãy con chung dài nhất (Longest Common Subsequence - LCS)",
      "Bài toán ba lô (Knapsack Problem)",
      "Bài toán tìm số nguyên tố"
    ],
    answer: "Bài toán tìm số nguyên tố",
  },
  {
    question: "Trong quy hoạch động, kỹ thuật lưu trữ kết quả của các bài toán con đã giải quyết được gọi là gì?",
    options: ["Memorization", "Memoization", "Recursion", "Iteration"],
    answer: "Memoization",
  },
  {
    question: "Độ phức tạp thời gian của thuật toán quy hoạch động cho bài toán ba lô (0/1 Knapsack Problem) là bao nhiêu?",
    options: ["O(n log n)", "O(n^2)", "O(nW)", "O(2^n)"],
    answer: "O(nW)",
  },
  {
    question: "Kỹ thuật quy hoạch động được áp dụng trong bài toán nào sau đây?",
    options: [
      "Tìm dãy con chung dài nhất (Longest Common Subsequence - LCS)",
      "Sắp xếp chọn (Selection Sort)",
      "Tìm kiếm nhị phân (Binary Search)",
      "Sắp xếp nổi bọt (Bubble Sort)"
    ],
    answer: "Tìm dãy con chung dài nhất (Longest Common Subsequence - LCS)",
  },
  {
    question: "Bài toán đường đi ngắn nhất từ một đỉnh đến mọi đỉnh khác trong đồ thị có thể được giải quyết bằng thuật toán nào sau đây sử dụng quy hoạch động?",
    options: [
      "Thuật toán Dijkstra",
      "Thuật toán Bellman-Ford",
      "Thuật toán Kruskal",
      "Thuật toán Prim"
    ],
    answer: "Thuật toán Bellman-Ford",
  },
  {
    question: "Trong quy hoạch động, điều kiện cơ bản (base case) thường được sử dụng để làm gì?",
    options: [
      "Xác định giá trị ban đầu cho các bài toán con",
      "Tăng độ phức tạp của thuật toán",
      "Tạo ra nhiều bài toán con hơn",
      "Giảm số lượng bài toán con"
    ],
    answer: "Xác định giá trị ban đầu cho các bài toán con",
  },
  {
    question: "Bài toán \"tính số Fibonacci thứ n\" có thể được giải quyết hiệu quả bằng quy hoạch động với độ phức tạp thời gian là bao nhiêu?",
    options: ["O(2^n)", "O(n)", "O(n^2)", "O(log n)"],
    answer: "O(n)",
  },
  {
    question: "Trong bài toán \"Tìm dãy con có tổng lớn nhất\" (Maximum Subarray Problem), kỹ thuật quy hoạch động được áp dụng như thế nào?",
    options: [
      "Chia mảng thành các phần nhỏ và tìm dãy con có tổng lớn nhất trong mỗi phần",
      "Sử dụng một mảng bổ sung để lưu trữ tổng của các dãy con kết thúc tại mỗi vị trí",
      "Tìm tổng của tất cả các phần tử trong mảng",
      "Sắp xếp mảng và tìm tổng của dãy con cuối cùng"
    ],
    answer: "Sử dụng một mảng bổ sung để lưu trữ tổng của các dãy con kết thúc tại mỗi vị trí",
  },
  {
    question: "Kỹ thuật quy hoạch động được sử dụng để giải bài toán chuỗi con đối xứng dài nhất (Longest Palindromic Subsequence) như thế nào?",
    options: [
      "Chia chuỗi thành các phần nhỏ và tìm chuỗi con đối xứng trong mỗi phần",
      "Sử dụng bảng để lưu trữ độ dài của chuỗi con đối xứng dài nhất cho các đoạn chuỗi",
      "Đảo ngược chuỗi và tìm chuỗi con chung dài nhất",
      "Sử dụng tìm kiếm nhị phân để tìm chuỗi con đối xứng"
    ],
    answer: "Sử dụng bảng để lưu trữ độ dài của chuỗi con đối xứng dài nhất cho các đoạn chuỗi",
  },
  {
    question: "Kỹ thuật quy hoạch động được sử dụng trong thuật toán Bellman-Ford để giải quyết bài toán nào?",
    options: [
      "Tìm cây khung nhỏ nhất (Minimum Spanning Tree)",
      "Tìm đường đi ngắn nhất từ một đỉnh đến mọi đỉnh khác trong đồ thị",
      "Tìm tất cả các đường đi ngắn nhất giữa mọi cặp đỉnh trong đồ thị",
      "Sắp xếp các cạnh của đồ thị theo trọng số"
    ],
    answer: "Tìm đường đi ngắn nhất từ một đỉnh đến mọi đỉnh khác trong đồ thị",
  }
];

const Quiz = () => {
  const [optionSelected, setOptionSelected] = useState("");

  const [userAnswers, setUserAnswers] = useState(
    Array.from({ length: quizData.length })
  );

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [isQuizEnded, setIsQuizEnded] = useState(false);

  const [score, setScore] = useState(0);

  const handleSelectedOption = (option, index) => {
    // tính điểm
    if (option === quizData[currentQuestion].answer) {
      setScore((prev) => prev + 1);
    }

    setOptionSelected(option);

    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuestion] = index;
    setUserAnswers(newUserAnswers);
  };

  const goNext = () => {
    if (currentQuestion === quizData.length - 1) {
      setIsQuizEnded(true);
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const goBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setIsQuizEnded(false);
    setOptionSelected("");
    setScore(0);
    setUserAnswers(Array.from({ length: quizData.length }));
  };

  const rewatchQuiz = () => {
    setCurrentQuestion(0);
    setIsQuizEnded(false);
  };

  useEffect(() => {
    const answer = Number(userAnswers[currentQuestion]);
    const pastOptionSelected = quizData[currentQuestion].options[answer];

    if (answer !== undefined) {
      setOptionSelected(pastOptionSelected);
    } else {
      setOptionSelected("");
    }
  }, [currentQuestion, userAnswers]);

  // useEffect(() => {
  //   if (optionSelected === quizData[currentQuestion].answer) {
  //     setScore((prev) => prev + 1);
  //   }
  // }, [optionSelected]);

  if (isQuizEnded) {
    return (
      <Results
        score={score}
        totalQuestionNum={quizData.length}
        restartQuiz={restartQuiz}
        rewatchQuiz={rewatchQuiz}
      />
    );
  }

  return (
    <div>
      <h2>Câu {currentQuestion + 1}</h2>
      <p className="question">{quizData[currentQuestion].question}</p>

      {quizData[currentQuestion].options.map((option, index) => (
        <button
          key={option}
          className={`option ${optionSelected === option ? "selected" : ""}`}
          disabled={!!optionSelected && optionSelected !== option}
          onClick={() => handleSelectedOption(option, index)}
        >
          {option}
        </button>
      ))}

      {optionSelected ? (
        optionSelected === quizData[currentQuestion].answer ? (
          <p className="correct-answer">Câu trả lời của bạn chính xác</p>
        ) : (
          <p className="incorrect-answer">Câu trả lời của bạn chưa chính xác</p>
        )
      ) : (
        ""
      )}

      <div className="nav-buttons">
        <button
          onClick={goBack}
          disabled={currentQuestion === 0}
        >
          Quay Lại
        </button>
        <button
          onClick={goNext}
          disabled={!optionSelected}
        >
          {currentQuestion === quizData.length - 1 ? "Hoàn Thành Quiz" : "Kế Tiếp"}
        </button>
      </div>
    </div>
  );
};

export default Quiz;
