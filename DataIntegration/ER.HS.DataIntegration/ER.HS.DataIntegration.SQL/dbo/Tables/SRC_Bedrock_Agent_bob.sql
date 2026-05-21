CREATE TABLE [dbo].[SRC_Bedrock_Agent_bob] (
    [er_CometId]                INT      NOT NULL,
    [er_bob_AncillaryWholesale] MONEY    NULL,
    [er_bob_MedicalWholesale]   MONEY    NULL,
    [er_bob_DBLWholesale]       MONEY    NULL,
    [er_bob_Over65Wholesale]    MONEY    NULL,
    [er_bob_Under65Wholesale]   MONEY    NULL,
    [er_bob_Wholesale]          MONEY    NULL,
    [er_bob_MBA]                MONEY    NULL,
    [er_OldestActivePolicy]     DATE     NULL,
    [er_MostRecent_NewBusiness] DATE     NULL,
    [er_MostRecent_Policy]      DATE     NULL,
    [InsertedOn]                DATETIME CONSTRAINT [DF_SRC_Bedrock_Agent_InsertedOn] DEFAULT (getdate()) NULL
);

