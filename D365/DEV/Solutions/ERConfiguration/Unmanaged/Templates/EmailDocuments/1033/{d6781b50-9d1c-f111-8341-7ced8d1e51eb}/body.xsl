<?xml version="1.0" ?><xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" version="1.0"><xsl:output method="text" indent="no"/><xsl:template match="/data"><![CDATA[<div data-wrapper="true" dir="ltr" style="font-family:&quot;Segoe UI&quot;; font-size:9pt">
<p style="margin:0; text-align:center"><span style="font-family:Calibri; font-size:11pt"><strong>TIME SENSITIVE HEALTH AND WELFARE BENEFIT INFORMATION!</strong></span></p>
<p style="margin:0">&nbsp;</p>
<p style="margin:0"><span style="font-family:Calibri; font-size:11pt">Hello </span>
<span>]]><xsl:choose><xsl:when test="incident/er_customercontactid/@name"><xsl:value-of select="incident/er_customercontactid/@name" /></xsl:when><xsl:otherwise></xsl:otherwise></xsl:choose><![CDATA[</span>
<span style="font-family:Calibri; font-size:11pt">with </span><span>]]><xsl:choose><xsl:when test="incident/er_insurancecarrierid/@name"><xsl:value-of select="incident/er_insurancecarrierid/@name" /></xsl:when><xsl:otherwise></xsl:otherwise></xsl:choose><![CDATA[</span>﻿<br>
&nbsp;</p>
<p style="margin:0"><span style="font-family:Calibri; font-size:11pt"><strong>RE: Time to Renew your Group Health Insurance with
</strong></span><span><strong>]]><xsl:choose><xsl:when test="incident/er_agencyid/@name"><xsl:value-of select="incident/er_agencyid/@name" /></xsl:when><xsl:otherwise></xsl:otherwise></xsl:choose><![CDATA[</strong></span><span style="font-family:Calibri; font-size:11pt"><strong> for
</strong></span><span><strong>]]><xsl:choose><xsl:when test="incident/er_renewaldate2"><xsl:value-of select="incident/er_renewaldate2" /></xsl:when><xsl:otherwise></xsl:otherwise></xsl:choose><![CDATA[</strong></span>﻿<br>
&nbsp;</p>
<p style="margin:0"><span style="font-family:Calibri; font-size:11pt">This notice is to confirm that you should have received your annual group medical renewal information directly from the insurance company that includes your new monthly premiums and plan
 options available to you for the upcoming plan year. <strong>Please take the time to review this information carefully.
</strong>If you have not received your renewal plan information, please contact our NY NJ Benefit Service Team at 1-855-874-0146. This information is time sensitive and requires your attention.</span></p>
<p style="margin:0"><br>
<span style="font-family:Calibri; font-size:11pt">Need assistance or not sure which plan is the best choice? ​ No question is too big or too small. We are here to help you understand your benefits, review alternative options, facilitate plan changes, and provide
 other insurance company offerings if necessary.</span></p>
<p style="margin:0"><br>
<span style="font-family:Calibri; font-size:11pt">We value your partnership and thank you for choosing My Benefit Advisor! Please contact our Benefit Service Team with any questions.</span></p>
<p style="margin:0"><br>
<span style="font-family:Calibri; font-size:11pt">Sincerely,</span><br>
<span style="font-family:Calibri; font-size:11pt">NY NJ Benefit Service Team</span><br>
<span style="font-family:Calibri; font-size:11pt">Email: </span><a href="mailto:nynjmemberservices@mybenefitadvisor.com"><span style="font-family:Calibri; font-size:11pt">nynjmemberservices@mybenefitadvisor.com</span></a><span style="font-family:Calibri; font-size:11pt">&nbsp;</span><br>
<span style="font-family:Calibri; font-size:11pt">Phone: 1-855-874-0146</span></p>
<p style="margin:0; text-align:center"><br>
<span style="font-family:Calibri; font-size:11pt"><strong>My Benefit Advisor, LLC</strong></span><br>
<a href="mailto:nynjmemberservices@mybenefitadvisor.com"><span style="font-family:Calibri; font-size:11pt">nynjmemberservices@mybenefitadvisor.com</span></a></p>
<p style="margin:0; text-align:center"><br>
<span style="font-family:Calibri; font-size:11pt"><strong>NY NJ Benefit Service Team: 1-855-874-0146</strong></span><br>
<span style="font-family:Calibri; font-size:11pt">Address: 225 Broadhollow Road, Suite 302</span></p>
<p style="margin:0; text-align:center"><span style="font-family:Calibri; font-size:11pt">Melville, NY 11747</span></p>
</div>]]></xsl:template></xsl:stylesheet>