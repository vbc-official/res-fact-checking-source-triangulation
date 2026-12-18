<#
.SYNOPSIS
PowerShell runner for standalone skill repository res-fact-checking-source-triangulation.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/res-fact-checking-source-triangulation'
)

$ErrorActionPreference = 'Stop'
$SkillId = '456'
$SkillSlug = 'res-fact-checking-source-triangulation'
$RepoUrl = 'https://github.com/vbc-official/res-fact-checking-source-triangulation.git'

$RequiredInputs = @(
    @{ Field = 'Claims List'; Detail = 'Specific factual statements, numbers, dates, or quotes requiring verification.' },
    @{ Field = 'Original Draft or Context'; Detail = 'Document or context where the claims appear so intent and scope are preserved.' },
    @{ Field = 'Verification Standard'; Detail = 'Required rigor level (e.g., publication-grade legal/medical check vs. internal brief).' },
    @{ Field = 'Available Access'; Detail = 'Known repositories, filings, databases, or constraints (e.g., paywalled journals).' }
)
$Checklist = @(
    'Atomic claim inventory extracted from the target document.',
    'Verification ledger with status verdicts, primary source citations, and exact notes.',
    'Redlined corrections for any inaccurate, outdated, or over-broad claims.',
    'List of unverified claims flagged for removal or replacement.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Rigorous Fact-Checking via Primary Source Triangulation'
            Category = 'Research, Learning & Critical Thinking'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
