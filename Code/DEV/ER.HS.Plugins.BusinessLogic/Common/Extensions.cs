using Microsoft.Xrm.Sdk;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Common
{
    public static class Extensions
    {
        public static bool IsCreate(this string message)
        {
            return string.Equals(message, "create", StringComparison.OrdinalIgnoreCase)
                || string.Equals(message, "createmultiple", StringComparison.OrdinalIgnoreCase);
        }

        public static bool IsUpdate(this string message)
        {
            return string.Equals(message, "update", StringComparison.OrdinalIgnoreCase)
                || string.Equals(message, "updatemultiple", StringComparison.OrdinalIgnoreCase);
        }

        public static string ToStrippedSSN(this string ssn)
        {
            var strippedSSN = string.IsNullOrWhiteSpace(ssn) ? string.Empty : ssn;
            strippedSSN = Regex.Replace(strippedSSN, "[^0-9]", "");
            return strippedSSN;
        }

        public static bool AreValuesEqual(this object value1, object value2)
        {
            if (value1 == null && value2 == null) return true;
            if (value1 == null || value2 == null) return false;

            // Entity Reference
            if (value1 is EntityReference er1 && value2 is EntityReference er2)
                return er1.Id == er2.Id;

            // OptionSet
            if (value1 is OptionSetValue os1 && value2 is OptionSetValue os2)
                return os1.Value == os2.Value;

            // Money
            if (value1 is Money m1 && value2 is Money m2)
                return m1.Value == m2.Value;

            // Decimal (Decimal Number)
            if (value1 is decimal dec1 && value2 is decimal dec2)
                return dec1 == dec2;

            // Whole Number (Int32)
            if (value1 is int int1 && value2 is int int2)
                return int1 == int2;

            // BigInt (Int64)
            if (value1 is long long1 && value2 is long long2)
                return long1 == long2;

            // DateTime
            if (value1 is DateTime d1 && value2 is DateTime d2)
                return d1 == d2;

            // Boolean
            if (value1 is bool b1 && value2 is bool b2)
                return b1 == b2;

            // String
            if (value1 is string s1 && value2 is string s2)
                return string.Equals(s1, s2, StringComparison.Ordinal);

            // Fallback
            return value1.Equals(value2);
        }

    }
}
