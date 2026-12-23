from pipeline.rag import get_rag_pipeline


def main():
    print("Initializing SilentChill RAG pipeline...")

    rag_chain = get_rag_pipeline()

    print("RAG pipeline initialized successfully!")

    question = input(
        "\nEnter your question about pharmaceutical cold-chain logistics: "
    ).strip()

    if not question:
        print("Please enter a question.")
        return

    print("\nGenerating answer...")

    answer = rag_chain.invoke(question)

    print("\n--- SilentChill RAG Answer ---")
    print(answer)


if __name__ == "__main__":
    main()