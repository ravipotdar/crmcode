CREATE TABLE dbo.CRM_transactioncurrency
(
	transactioncurrencyid			UNIQUEIDENTIFIER,
	currencyname					NVARCHAR(100),
	isocurrencycode					NVARCHAR(5),
	exchangerate					DECIMAL(23, 10),
	currencysymbol					NVARCHAR(10),
	currencyprecision				INT
)
GO