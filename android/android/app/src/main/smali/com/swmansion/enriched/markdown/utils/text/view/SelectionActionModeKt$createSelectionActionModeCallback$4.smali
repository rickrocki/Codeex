.class public final Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/ActionMode$Callback;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->createSelectionActionModeCallback(Landroid/widget/TextView;Lsy0;Lsy0;Lhz0;Lhz0;)Landroid/view/ActionMode$Callback;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $getCustomItemTexts:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field final synthetic $getSelectionMenuConfig:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field final synthetic $onCustomItemPress:Lhz0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lhz0;"
        }
    .end annotation
.end field

.field final synthetic $onSelectionCopy:Lhz0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lhz0;"
        }
    .end annotation
.end field

.field final synthetic $textView:Landroid/widget/TextView;


# direct methods
.method public constructor <init>(Landroid/widget/TextView;Lsy0;Lsy0;Lhz0;Lhz0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/widget/TextView;",
            "Lsy0;",
            "Lsy0;",
            "Lhz0;",
            "Lhz0;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$textView:Landroid/widget/TextView;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$getSelectionMenuConfig:Lsy0;

    .line 4
    .line 5
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$getCustomItemTexts:Lsy0;

    .line 6
    .line 7
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$onSelectionCopy:Lhz0;

    .line 8
    .line 9
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$onCustomItemPress:Lhz0;

    .line 10
    .line 11
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 12
    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public onActionItemClicked(Landroid/view/ActionMode;Landroid/view/MenuItem;)Z
    .locals 5

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p2, :cond_7

    .line 3
    .line 4
    invoke-interface {p2}, Landroid/view/MenuItem;->getItemId()I

    .line 5
    .line 6
    .line 7
    move-result p2

    .line 8
    const v1, 0x1020021

    .line 9
    .line 10
    .line 11
    if-ne p2, v1, :cond_0

    .line 12
    .line 13
    return v0

    .line 14
    :cond_0
    const/16 v1, 0x3e8

    .line 15
    .line 16
    if-eq p2, v1, :cond_2

    .line 17
    .line 18
    const/16 v1, 0x3e9

    .line 19
    .line 20
    if-eq p2, v1, :cond_1

    .line 21
    .line 22
    const/4 v1, 0x0

    .line 23
    goto :goto_0

    .line 24
    :cond_1
    sget-object v1, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;->IMAGE_URLS:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;

    .line 25
    .line 26
    goto :goto_0

    .line 27
    :cond_2
    sget-object v1, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;->MARKDOWN:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;

    .line 28
    .line 29
    :goto_0
    const/4 v2, 0x1

    .line 30
    if-eqz v1, :cond_4

    .line 31
    .line 32
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$textView:Landroid/widget/TextView;

    .line 33
    .line 34
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$onSelectionCopy:Lhz0;

    .line 35
    .line 36
    invoke-static {p2, v1, p0}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->copySelection(Landroid/widget/TextView;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;Lhz0;)Z

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    if-eqz p0, :cond_3

    .line 41
    .line 42
    if-eqz p1, :cond_3

    .line 43
    .line 44
    invoke-virtual {p1}, Landroid/view/ActionMode;->finish()V

    .line 45
    .line 46
    .line 47
    :cond_3
    return v2

    .line 48
    :cond_4
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$getCustomItemTexts:Lsy0;

    .line 49
    .line 50
    invoke-interface {v1}, Lsy0;->invoke()Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object v1

    .line 54
    check-cast v1, Ljava/util/List;

    .line 55
    .line 56
    add-int/lit16 p2, p2, -0x7d0

    .line 57
    .line 58
    if-ltz p2, :cond_7

    .line 59
    .line 60
    invoke-interface {v1}, Ljava/util/Collection;->size()I

    .line 61
    .line 62
    .line 63
    move-result v3

    .line 64
    if-ge p2, v3, :cond_7

    .line 65
    .line 66
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$textView:Landroid/widget/TextView;

    .line 67
    .line 68
    invoke-virtual {v0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 69
    .line 70
    .line 71
    move-result v0

    .line 72
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$textView:Landroid/widget/TextView;

    .line 73
    .line 74
    invoke-virtual {v3}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 75
    .line 76
    .line 77
    move-result v3

    .line 78
    if-ltz v0, :cond_5

    .line 79
    .line 80
    if-le v3, v0, :cond_5

    .line 81
    .line 82
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$textView:Landroid/widget/TextView;

    .line 83
    .line 84
    invoke-virtual {v4}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 85
    .line 86
    .line 87
    move-result-object v4

    .line 88
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 89
    .line 90
    .line 91
    invoke-interface {v4, v0, v3}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 92
    .line 93
    .line 94
    move-result-object v4

    .line 95
    invoke-virtual {v4}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object v4

    .line 99
    goto :goto_1

    .line 100
    :cond_5
    const-string v4, ""

    .line 101
    .line 102
    :goto_1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$onCustomItemPress:Lhz0;

    .line 103
    .line 104
    invoke-interface {v1, p2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    move-result-object p2

    .line 108
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 109
    .line 110
    .line 111
    move-result-object v0

    .line 112
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 113
    .line 114
    .line 115
    move-result-object v1

    .line 116
    invoke-interface {p0, p2, v4, v0, v1}, Lhz0;->invoke(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 117
    .line 118
    .line 119
    if-eqz p1, :cond_6

    .line 120
    .line 121
    invoke-virtual {p1}, Landroid/view/ActionMode;->finish()V

    .line 122
    .line 123
    .line 124
    :cond_6
    return v2

    .line 125
    :cond_7
    return v0
.end method

.method public onCreateActionMode(Landroid/view/ActionMode;Landroid/view/Menu;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$textView:Landroid/widget/TextView;

    .line 2
    .line 3
    instance-of p2, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;

    .line 4
    .line 5
    if-eqz p2, :cond_0

    .line 6
    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;

    .line 8
    .line 9
    goto :goto_0

    .line 10
    :cond_0
    const/4 p0, 0x0

    .line 11
    :goto_0
    if-eqz p0, :cond_1

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->setSelectionActionMode$com_dsh_mobile_react_native_enriched_markdown_release(Landroid/view/ActionMode;)V

    .line 14
    .line 15
    .line 16
    :cond_1
    const/4 p0, 0x1

    .line 17
    return p0
.end method

.method public onDestroyActionMode(Landroid/view/ActionMode;)V
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$textView:Landroid/widget/TextView;

    .line 2
    .line 3
    instance-of p1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    if-eqz p1, :cond_0

    .line 7
    .line 8
    check-cast p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;

    .line 9
    .line 10
    goto :goto_0

    .line 11
    :cond_0
    move-object p0, v0

    .line 12
    :goto_0
    if-eqz p0, :cond_1

    .line 13
    .line 14
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->setSelectionActionMode$com_dsh_mobile_react_native_enriched_markdown_release(Landroid/view/ActionMode;)V

    .line 15
    .line 16
    .line 17
    :cond_1
    return-void
.end method

.method public onPrepareActionMode(Landroid/view/ActionMode;Landroid/view/Menu;)Z
    .locals 8

    .line 1
    const/4 p1, 0x0

    .line 2
    if-nez p2, :cond_0

    .line 3
    .line 4
    return p1

    .line 5
    :cond_0
    const/16 v0, 0x3e8

    .line 6
    .line 7
    invoke-interface {p2, v0}, Landroid/view/Menu;->removeItem(I)V

    .line 8
    .line 9
    .line 10
    const/16 v1, 0x3e9

    .line 11
    .line 12
    invoke-interface {p2, v1}, Landroid/view/Menu;->removeItem(I)V

    .line 13
    .line 14
    .line 15
    const/16 v2, 0x7d1

    .line 16
    .line 17
    invoke-interface {p2, v2}, Landroid/view/Menu;->removeGroup(I)V

    .line 18
    .line 19
    .line 20
    move v3, p1

    .line 21
    :goto_0
    const/16 v4, 0x10

    .line 22
    .line 23
    if-ge v3, v4, :cond_1

    .line 24
    .line 25
    add-int/lit16 v4, v3, 0x7d0

    .line 26
    .line 27
    invoke-interface {p2, v4}, Landroid/view/Menu;->removeItem(I)V

    .line 28
    .line 29
    .line 30
    add-int/lit8 v3, v3, 0x1

    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_1
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$getSelectionMenuConfig:Lsy0;

    .line 34
    .line 35
    invoke-interface {v3}, Lsy0;->invoke()Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v3

    .line 39
    check-cast v3, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 40
    .line 41
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->getCopyLabel()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v4

    .line 45
    invoke-interface {v4}, Ljava/lang/CharSequence;->length()I

    .line 46
    .line 47
    .line 48
    move-result v4

    .line 49
    const v5, 0x1020021

    .line 50
    .line 51
    .line 52
    if-lez v4, :cond_2

    .line 53
    .line 54
    invoke-interface {p2, v5}, Landroid/view/Menu;->findItem(I)Landroid/view/MenuItem;

    .line 55
    .line 56
    .line 57
    move-result-object v4

    .line 58
    if-eqz v4, :cond_2

    .line 59
    .line 60
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->getCopyLabel()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v6

    .line 64
    invoke-interface {v4, v6}, Landroid/view/MenuItem;->setTitle(Ljava/lang/CharSequence;)Landroid/view/MenuItem;

    .line 65
    .line 66
    .line 67
    :cond_2
    invoke-interface {p2, v5}, Landroid/view/Menu;->findItem(I)Landroid/view/MenuItem;

    .line 68
    .line 69
    .line 70
    move-result-object v4

    .line 71
    if-eqz v4, :cond_3

    .line 72
    .line 73
    const/4 v5, 0x2

    .line 74
    invoke-interface {v4, v5}, Landroid/view/MenuItem;->setShowAsAction(I)V

    .line 75
    .line 76
    .line 77
    :cond_3
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->getCopyAsMarkdown()Z

    .line 78
    .line 79
    .line 80
    move-result v4

    .line 81
    if-eqz v4, :cond_4

    .line 82
    .line 83
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$textView:Landroid/widget/TextView;

    .line 84
    .line 85
    invoke-virtual {v4}, Landroid/widget/TextView;->getSelectionStart()I

    .line 86
    .line 87
    .line 88
    move-result v4

    .line 89
    if-ltz v4, :cond_4

    .line 90
    .line 91
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$textView:Landroid/widget/TextView;

    .line 92
    .line 93
    invoke-virtual {v4}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 94
    .line 95
    .line 96
    move-result v4

    .line 97
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$textView:Landroid/widget/TextView;

    .line 98
    .line 99
    invoke-virtual {v5}, Landroid/widget/TextView;->getSelectionStart()I

    .line 100
    .line 101
    .line 102
    move-result v5

    .line 103
    if-le v4, v5, :cond_4

    .line 104
    .line 105
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->getCopyAsMarkdownLabel()Ljava/lang/String;

    .line 106
    .line 107
    .line 108
    move-result-object v4

    .line 109
    invoke-interface {p2, p1, v0, p1, v4}, Landroid/view/Menu;->add(IIILjava/lang/CharSequence;)Landroid/view/MenuItem;

    .line 110
    .line 111
    .line 112
    :cond_4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$textView:Landroid/widget/TextView;

    .line 113
    .line 114
    invoke-virtual {v0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 115
    .line 116
    .line 117
    move-result v0

    .line 118
    const/4 v4, 0x1

    .line 119
    if-ltz v0, :cond_6

    .line 120
    .line 121
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$textView:Landroid/widget/TextView;

    .line 122
    .line 123
    invoke-virtual {v0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 124
    .line 125
    .line 126
    move-result v0

    .line 127
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$textView:Landroid/widget/TextView;

    .line 128
    .line 129
    invoke-virtual {v5}, Landroid/widget/TextView;->getSelectionStart()I

    .line 130
    .line 131
    .line 132
    move-result v5

    .line 133
    if-le v0, v5, :cond_6

    .line 134
    .line 135
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$getCustomItemTexts:Lsy0;

    .line 136
    .line 137
    invoke-interface {v0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 138
    .line 139
    .line 140
    move-result-object v0

    .line 141
    check-cast v0, Ljava/util/List;

    .line 142
    .line 143
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 144
    .line 145
    .line 146
    move-result-object v0

    .line 147
    move v5, p1

    .line 148
    :goto_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 149
    .line 150
    .line 151
    move-result v6

    .line 152
    if-eqz v6, :cond_6

    .line 153
    .line 154
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 155
    .line 156
    .line 157
    move-result-object v6

    .line 158
    add-int/lit8 v7, v5, 0x1

    .line 159
    .line 160
    if-ltz v5, :cond_5

    .line 161
    .line 162
    check-cast v6, Ljava/lang/String;

    .line 163
    .line 164
    add-int/lit16 v5, v5, 0x7d0

    .line 165
    .line 166
    invoke-interface {p2, v2, v5, v5, v6}, Landroid/view/Menu;->add(IIILjava/lang/CharSequence;)Landroid/view/MenuItem;

    .line 167
    .line 168
    .line 169
    move-result-object v5

    .line 170
    invoke-interface {v5, v4}, Landroid/view/MenuItem;->setShowAsAction(I)V

    .line 171
    .line 172
    .line 173
    move v5, v7

    .line 174
    goto :goto_1

    .line 175
    :cond_5
    invoke-static {}, Lq20;->l()V

    .line 176
    .line 177
    .line 178
    const/4 p0, 0x0

    .line 179
    throw p0

    .line 180
    :cond_6
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->getCopyImageUrl()Z

    .line 181
    .line 182
    .line 183
    move-result v0

    .line 184
    if-eqz v0, :cond_7

    .line 185
    .line 186
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;->$textView:Landroid/widget/TextView;

    .line 187
    .line 188
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->access$getImageUrlsInSelection(Landroid/widget/TextView;)Ljava/util/List;

    .line 189
    .line 190
    .line 191
    move-result-object p0

    .line 192
    goto :goto_2

    .line 193
    :cond_7
    sget-object p0, Lvk0;->W:Lvk0;

    .line 194
    .line 195
    :goto_2
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 196
    .line 197
    .line 198
    move-result v0

    .line 199
    if-nez v0, :cond_8

    .line 200
    .line 201
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 202
    .line 203
    .line 204
    move-result p0

    .line 205
    invoke-static {v3, p0}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->access$imageUrlsTitle(Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;I)Ljava/lang/String;

    .line 206
    .line 207
    .line 208
    move-result-object p0

    .line 209
    invoke-interface {p2, p1, v1, p1, p0}, Landroid/view/Menu;->add(IIILjava/lang/CharSequence;)Landroid/view/MenuItem;

    .line 210
    .line 211
    .line 212
    :cond_8
    return v4
.end method
