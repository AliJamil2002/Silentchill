from langchain_core.tools import tool, StructuredTool

from pipeline.ml import predict_shipment
from schemas.mlschema import ShipmentInput


def create_ml_tool(model, threshold):

    def run_ml(**shipment_data):

        result = predict_shipment(
            input_data=shipment_data,
            model=model,
            threshold=threshold
        )

        return result.model_dump()

    ml_tool = StructuredTool.from_function(
        func=run_ml,
        name="silentchill_ml_tool",
        description="""
        Analyze pharmaceutical shipment data using the
        SilentChill XGBoost model.

        Detect potential silent failures and classify
        shipment risk.

        Use this tool when the user provides shipment
        information and requests ML-based risk analysis.
        """,
        args_schema=ShipmentInput
    )

    return ml_tool