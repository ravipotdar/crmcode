<?xml version="1.0" ?><xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" version="1.0"><xsl:output method="text" indent="no"/><xsl:template match="/data"><![CDATA[<div data-wrapper="true" dir="ltr" style="">
<p style="margin:0">Hello <span>]]><xsl:choose><xsl:when test="contact/firstname"><xsl:value-of select="contact/firstname" /></xsl:when><xsl:otherwise></xsl:otherwise></xsl:choose><![CDATA[</span></p>
<p style="margin:0">This is a notification to confirm your agency information has been verified in our system and you are confirmed “Ready to Sell” with Emerson Rogers. &nbsp;For any questions or guidance on how to get started with Emerson Rogers, please contact
 your Account Executive.</p>
<p style="margin:0">&nbsp;</p>
<p style="margin:0">Meanwhile we invite you to create an account on our website: <a href="https://www.emersonrogers.com" target="_blank" rel="noopener noreferrer">
Click Here</a> &nbsp;as well as follow us on LinkedIn : <a href="https://www.linkedin.com/company/emerson-rogers" target="_blank" rel="noopener noreferrer">
LinkedIn</a>.</p>
<p style="margin:0">&nbsp;</p>
<p style="margin:0">Sincerely,</p>
<p style="margin:0">Emerson Rogers</p>
<p style="margin:0">&nbsp;</p>
<p style="margin:0">&nbsp;</p>
<p style="margin:0">LinkedIn URL -</p>
<p style="margin:0">https:/www./linkedin.com/company/emerson-rogers</p>
</div>]]></xsl:template></xsl:stylesheet>