<?xml version="1.0" ?><xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" version="1.0"><xsl:output method="text" indent="no"/><xsl:template match="/data"><![CDATA[<div data-wrapper="true" dir="ltr" style="font-family:&quot;Segoe UI&quot;; font-size:9pt">
<p style="margin:0"><span style="font-family:Calibri; font-size:11pt">Hello </span>
<span>]]><xsl:choose><xsl:when test="incident/er_customercontactid/@name"><xsl:value-of select="incident/er_customercontactid/@name" /></xsl:when><xsl:otherwise></xsl:otherwise></xsl:choose><![CDATA[</span><span style="font-family:Calibri; font-size:11pt"> with
</span><span>]]><xsl:choose><xsl:when test="incident/er_insurancecarrierid/@name"><xsl:value-of select="incident/er_insurancecarrierid/@name" /></xsl:when><xsl:otherwise></xsl:otherwise></xsl:choose><![CDATA[</span>﻿<br>
&nbsp;</p>
<p style="margin:0"><span style="font-family:Calibri; font-size:11pt"><strong>RE: Group Medical Renewal Approaching with
</strong></span><span><strong>]]><xsl:choose><xsl:when test="incident/er_agencyid/@name"><xsl:value-of select="incident/er_agencyid/@name" /></xsl:when><xsl:otherwise></xsl:otherwise></xsl:choose><![CDATA[</strong></span><span style="font-family:Calibri; font-size:11pt"><strong> for
</strong></span><span><strong>]]><xsl:choose><xsl:when test="incident/er_renewaldate2"><xsl:value-of select="incident/er_renewaldate2" /></xsl:when><xsl:otherwise></xsl:otherwise></xsl:choose><![CDATA[</strong></span>﻿<br>
&nbsp;</p>
<p style="margin:0"><span style="font-family:Calibri; font-size:11pt">Thank you for being a valued My Benefit Advisor client! ​ Your group medical policy renewal date is approaching.</span></p>
<p style="margin:0"><br>
<span style="font-family:Calibri; font-size:11pt">In the next few weeks, you will receive information directly from the insurance company regarding your options for renewing coverage(s). ​ This will include your new monthly premium amount, any changes to your
 current plan or benefits and additional available plan options. ​ Please note that your monthly premium, deductible, or maximum out-of-pocket amounts you pay are likely to increase or decrease, depending on the coverage or plan type.</span></p>
<p style="margin:0"><br>
<span style="font-family:Calibri; font-size:11pt">If you have any questions about your upcoming renewal, current benefit plan(s) or if you don't receive your packet within 30 days, please contact the Benefit Service Team at 1-800-556-4699.</span></p>
<p style="margin:0"><br>
<span style="font-family:Calibri; font-size:11pt">As your trusted benefits partner, we look forward to discussing and reviewing your upcoming renewal options in greater detail.</span></p>
<p style="margin:0"><br>
<span style="font-family:Calibri; font-size:11pt">Sincerely,</span></p>
<p style="margin:0"><span style="font-family:Calibri; font-size:11pt">Benefit Service Team</span></p>
<p style="margin:0"><span style="font-family:Calibri; font-size:11pt">Email: </span>
<a href="mailto:renewals@mybenefitadvisor.com"><span style="font-family:Calibri; font-size:11pt">renewals@mybenefitadvisor.com</span></a><span style="font-family:Calibri; font-size:11pt">&nbsp;</span><br>
<span style="font-family:Calibri; font-size:11pt">Phone: 1-800-556-4699</span></p>
<p style="margin:0; text-align:center"><br>
<span style="font-family:Calibri; font-size:11pt"><strong>My Benefit Advisor</strong></span><br>
<a href="mailto:renewals@mybenefitadvisor.com"><span style="font-family:Calibri; font-size:11pt">renewals@mybenefitadvisor.com</span></a><span style="font-family:Calibri; font-size:11pt">&nbsp;</span><br>
<span style="font-family:Calibri; font-size:11pt">Benefit Service Center: 1-800-556-4699</span><br>
<span style="font-family:Calibri; font-size:11pt">100 Pinewood Lane Suite 301</span><br>
<span style="font-family:Calibri; font-size:11pt">Warrendale, Pennsylvania 15086</span></p>
</div>]]></xsl:template></xsl:stylesheet>