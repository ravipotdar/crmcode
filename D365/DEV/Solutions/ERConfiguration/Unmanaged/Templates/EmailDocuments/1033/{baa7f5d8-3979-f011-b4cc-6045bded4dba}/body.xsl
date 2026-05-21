<?xml version="1.0" ?><xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" version="1.0"><xsl:output method="text" indent="no"/><xsl:template match="/data"><![CDATA[<div data-wrapper="true" dir="ltr" style="font-family:&quot;Segoe UI&quot;; font-size:9pt">
<div>Dear <span>]]><xsl:choose><xsl:when test="incident/customerid/@name"><xsl:value-of select="incident/customerid/@name" /></xsl:when><xsl:otherwise></xsl:otherwise></xsl:choose><![CDATA[</span>﻿,</div>
<div>&nbsp;</div>
<div>Your request has been received and assigned to ]]><xsl:choose><xsl:when test="incident/ownerid/@name"><xsl:value-of select="incident/ownerid/@name" /></xsl:when><xsl:otherwise></xsl:otherwise></xsl:choose><![CDATA[﻿.</div>
<div>&nbsp;</div>
<div>We will be working to address your case and will reach out for any further information.</div>
<div>&nbsp;</div>
<div>Respectfully,</div>
<div>&nbsp;</div>
<p style="margin:0">]]><xsl:choose><xsl:when test="incident/ownerid/@name"><xsl:value-of select="incident/ownerid/@name" /></xsl:when><xsl:otherwise></xsl:otherwise></xsl:choose><![CDATA[﻿</p>
<p style="margin:0">&nbsp;</p>
</div>]]></xsl:template></xsl:stylesheet>