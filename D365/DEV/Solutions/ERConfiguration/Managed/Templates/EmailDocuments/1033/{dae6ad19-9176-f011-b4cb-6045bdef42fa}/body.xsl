<?xml version="1.0" ?><xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" version="1.0"><xsl:output method="text" indent="no"/><xsl:template match="/data"><![CDATA[<div data-wrapper="true" dir="ltr" style="">
<p style="margin:0">Dear <span>]]><xsl:choose><xsl:when test="incident/primarycontactid/@name"><xsl:value-of select="incident/primarycontactid/@name" /></xsl:when><xsl:otherwise>Valued Customer</xsl:otherwise></xsl:choose><![CDATA[</span>,</p>
<p style="margin:0"><br>
You have one or more policies up for renewal</p>
<p style="margin:0">&nbsp;</p>
<p style="margin:0"><span data-teams="true">&lt;Insert Information&gt;</span>﻿</p>
<p style="margin:0">&nbsp;</p>
<p style="margin:0"><br>
Thank you,</p>
<p style="margin:0"><span>]]><xsl:choose><xsl:when test="incident/ownerid/@name"><xsl:value-of select="incident/ownerid/@name" /></xsl:when><xsl:otherwise></xsl:otherwise></xsl:choose><![CDATA[</span></p>
</div>]]></xsl:template></xsl:stylesheet>