<#
.SYNOPSIS
PowerShell runner for standalone skill repository doc-speech-keynote-talk-outline.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/doc-speech-keynote-talk-outline'
)

$ErrorActionPreference = 'Stop'
$SkillId = '417'
$SkillSlug = 'doc-speech-keynote-talk-outline'
$RepoUrl = 'https://github.com/vbc-official/doc-speech-keynote-talk-outline.git'

$RequiredInputs = @(
    @{ Field = 'Talk Title & Core Thesis'; Detail = 'Working title and the single central takeaway the audience should remember.' },
    @{ Field = 'Audience & Event'; Detail = 'Conference/event name, audience expertise level, and what they care about.' },
    @{ Field = 'Time Slot'; Detail = 'Exact speaking duration (e.g., 5 min, 20 min, 35 min + 10 min Q&A).' },
    @{ Field = 'Stories, Demos & Data'; Detail = 'Personal war stories, live/recorded demos, or key metrics to include.' }
)
$Checklist = @(
    'Complete time-budgeted Talk Outline or Script with `[SLIDE]`, `[PAUSE]`, and `[DEMO]` cues.',
    '90-second opening hook and clearly stated Core Thesis.',
    'Word count and section timings calibrated to ~130 WPM with 15% buffer.',
    'Closing callback, actionable takeaway, and 3 prepared Q&A responses.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Structuring Memorable Conference Talks and Keynote Presentations'
            Category = 'Technical & Business Writing'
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
