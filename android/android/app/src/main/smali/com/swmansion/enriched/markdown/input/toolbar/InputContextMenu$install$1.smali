.class public final Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/ActionMode$Callback;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->install()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;->this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onActionItemClicked(Landroid/view/ActionMode;Landroid/view/MenuItem;)Z
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-interface {p2}, Landroid/view/MenuItem;->getItemId()I

    .line 8
    .line 9
    .line 10
    move-result p2

    .line 11
    const/16 v0, 0x3ea

    .line 12
    .line 13
    const/4 v1, 0x1

    .line 14
    if-ne p2, v0, :cond_0

    .line 15
    .line 16
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;->this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 17
    .line 18
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->copyAsMarkdown()V

    .line 19
    .line 20
    .line 21
    invoke-virtual {p1}, Landroid/view/ActionMode;->finish()V

    .line 22
    .line 23
    .line 24
    return v1

    .line 25
    :cond_0
    add-int/lit16 v0, p2, -0x44c

    .line 26
    .line 27
    if-ltz v0, :cond_1

    .line 28
    .line 29
    invoke-static {}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->access$getFORMAT_ITEMS$cp()Ljava/util/List;

    .line 30
    .line 31
    .line 32
    move-result-object v2

    .line 33
    invoke-interface {v2}, Ljava/util/Collection;->size()I

    .line 34
    .line 35
    .line 36
    move-result v2

    .line 37
    if-ge v0, v2, :cond_1

    .line 38
    .line 39
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;->this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 40
    .line 41
    invoke-static {}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->access$getFORMAT_ITEMS$cp()Ljava/util/List;

    .line 42
    .line 43
    .line 44
    move-result-object p2

    .line 45
    invoke-interface {p2, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object p2

    .line 49
    check-cast p2, Li12;

    .line 50
    .line 51
    iget-object p2, p2, Li12;->W:Ljava/lang/Object;

    .line 52
    .line 53
    check-cast p2, Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 54
    .line 55
    invoke-static {p0, p2}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->access$applyFormat(Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;Lcom/swmansion/enriched/markdown/input/model/StyleType;)V

    .line 56
    .line 57
    .line 58
    invoke-virtual {p1}, Landroid/view/ActionMode;->finish()V

    .line 59
    .line 60
    .line 61
    return v1

    .line 62
    :cond_1
    add-int/lit16 p2, p2, -0x7d1

    .line 63
    .line 64
    if-ltz p2, :cond_4

    .line 65
    .line 66
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;->this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 67
    .line 68
    invoke-static {v0}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->access$getCustomItemTexts$p(Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;)Ljava/util/List;

    .line 69
    .line 70
    .line 71
    move-result-object v0

    .line 72
    invoke-interface {v0}, Ljava/util/Collection;->size()I

    .line 73
    .line 74
    .line 75
    move-result v0

    .line 76
    if-ge p2, v0, :cond_4

    .line 77
    .line 78
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;->this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 79
    .line 80
    invoke-static {v0}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->access$getView$p(Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;)Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 81
    .line 82
    .line 83
    move-result-object v0

    .line 84
    invoke-virtual {v0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 85
    .line 86
    .line 87
    move-result v0

    .line 88
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;->this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 89
    .line 90
    invoke-static {v2}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->access$getView$p(Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;)Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 91
    .line 92
    .line 93
    move-result-object v2

    .line 94
    invoke-virtual {v2}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 95
    .line 96
    .line 97
    move-result v2

    .line 98
    const-string v3, ""

    .line 99
    .line 100
    if-ge v0, v2, :cond_3

    .line 101
    .line 102
    sget-object v4, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;

    .line 103
    .line 104
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;->this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 105
    .line 106
    invoke-static {v5}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->access$getView$p(Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;)Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 107
    .line 108
    .line 109
    move-result-object v5

    .line 110
    invoke-virtual {v5}, Lo8;->getText()Landroid/text/Editable;

    .line 111
    .line 112
    .line 113
    move-result-object v5

    .line 114
    if-eqz v5, :cond_2

    .line 115
    .line 116
    invoke-interface {v5, v0, v2}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 117
    .line 118
    .line 119
    move-result-object v5

    .line 120
    invoke-virtual {v5}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object v5

    .line 124
    if-eqz v5, :cond_2

    .line 125
    .line 126
    move-object v3, v5

    .line 127
    :cond_2
    invoke-virtual {v4, v3}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->stripZwsp(Ljava/lang/String;)Ljava/lang/String;

    .line 128
    .line 129
    .line 130
    move-result-object v3

    .line 131
    :cond_3
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;->this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 132
    .line 133
    invoke-static {v4}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->access$getView$p(Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;)Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 134
    .line 135
    .line 136
    move-result-object v4

    .line 137
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEventEmitter()Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 138
    .line 139
    .line 140
    move-result-object v4

    .line 141
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;->this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 142
    .line 143
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->access$getCustomItemTexts$p(Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;)Ljava/util/List;

    .line 144
    .line 145
    .line 146
    move-result-object p0

    .line 147
    invoke-interface {p0, p2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 148
    .line 149
    .line 150
    move-result-object p0

    .line 151
    check-cast p0, Ljava/lang/String;

    .line 152
    .line 153
    invoke-virtual {v4, p0, v3, v0, v2}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitContextMenuItemPress(Ljava/lang/String;Ljava/lang/String;II)V

    .line 154
    .line 155
    .line 156
    invoke-virtual {p1}, Landroid/view/ActionMode;->finish()V

    .line 157
    .line 158
    .line 159
    return v1

    .line 160
    :cond_4
    const/4 p0, 0x0

    .line 161
    return p0
.end method

.method public onCreateActionMode(Landroid/view/ActionMode;Landroid/view/Menu;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    return p0
.end method

.method public onDestroyActionMode(Landroid/view/ActionMode;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public onPrepareActionMode(Landroid/view/ActionMode;Landroid/view/Menu;)Z
    .locals 12

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/16 p1, 0x3e9

    .line 8
    .line 9
    invoke-interface {p2, p1}, Landroid/view/Menu;->removeItem(I)V

    .line 10
    .line 11
    .line 12
    const/16 v0, 0x3ea

    .line 13
    .line 14
    invoke-interface {p2, v0}, Landroid/view/Menu;->removeItem(I)V

    .line 15
    .line 16
    .line 17
    const/16 v1, 0x3e8

    .line 18
    .line 19
    invoke-interface {p2, v1}, Landroid/view/Menu;->removeGroup(I)V

    .line 20
    .line 21
    .line 22
    const/16 v2, 0x7d0

    .line 23
    .line 24
    invoke-interface {p2, v2}, Landroid/view/Menu;->removeGroup(I)V

    .line 25
    .line 26
    .line 27
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;->this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 28
    .line 29
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->getSelectionMenuConfig()Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;

    .line 30
    .line 31
    .line 32
    move-result-object v3

    .line 33
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->getFormat()Z

    .line 34
    .line 35
    .line 36
    move-result v3

    .line 37
    const/4 v4, 0x0

    .line 38
    const/4 v5, 0x0

    .line 39
    if-eqz v3, :cond_2

    .line 40
    .line 41
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;->this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 42
    .line 43
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->getSelectionMenuConfig()Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;

    .line 44
    .line 45
    .line 46
    move-result-object v3

    .line 47
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->getFormatLabel()Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v3

    .line 51
    const/16 v6, 0x64

    .line 52
    .line 53
    invoke-interface {p2, v1, p1, v6, v3}, Landroid/view/Menu;->addSubMenu(IIILjava/lang/CharSequence;)Landroid/view/SubMenu;

    .line 54
    .line 55
    .line 56
    move-result-object p1

    .line 57
    invoke-static {}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->access$getFORMAT_ITEMS$cp()Ljava/util/List;

    .line 58
    .line 59
    .line 60
    move-result-object v3

    .line 61
    iget-object v6, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;->this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 62
    .line 63
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 64
    .line 65
    .line 66
    move-result-object v3

    .line 67
    move v7, v5

    .line 68
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 69
    .line 70
    .line 71
    move-result v8

    .line 72
    if-eqz v8, :cond_2

    .line 73
    .line 74
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object v8

    .line 78
    add-int/lit8 v9, v7, 0x1

    .line 79
    .line 80
    if-ltz v7, :cond_1

    .line 81
    .line 82
    check-cast v8, Li12;

    .line 83
    .line 84
    iget-object v10, v8, Li12;->W:Ljava/lang/Object;

    .line 85
    .line 86
    check-cast v10, Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 87
    .line 88
    iget-object v8, v8, Li12;->X:Ljava/lang/Object;

    .line 89
    .line 90
    check-cast v8, Lkotlin/jvm/functions/Function1;

    .line 91
    .line 92
    invoke-static {v6, v10}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->access$isFormatItemVisible(Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;Lcom/swmansion/enriched/markdown/input/model/StyleType;)Z

    .line 93
    .line 94
    .line 95
    move-result v10

    .line 96
    if-eqz v10, :cond_0

    .line 97
    .line 98
    add-int/lit16 v10, v7, 0x44c

    .line 99
    .line 100
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->getFormatMenuConfig()Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 101
    .line 102
    .line 103
    move-result-object v11

    .line 104
    invoke-interface {v8, v11}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    move-result-object v8

    .line 108
    check-cast v8, Ljava/lang/CharSequence;

    .line 109
    .line 110
    invoke-interface {p1, v5, v10, v7, v8}, Landroid/view/Menu;->add(IIILjava/lang/CharSequence;)Landroid/view/MenuItem;

    .line 111
    .line 112
    .line 113
    :cond_0
    move v7, v9

    .line 114
    goto :goto_0

    .line 115
    :cond_1
    invoke-static {}, Lq20;->l()V

    .line 116
    .line 117
    .line 118
    throw v4

    .line 119
    :cond_2
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;->this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 120
    .line 121
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->access$getView$p(Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;)Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 122
    .line 123
    .line 124
    move-result-object p1

    .line 125
    invoke-virtual {p1}, Landroid/widget/TextView;->getSelectionStart()I

    .line 126
    .line 127
    .line 128
    move-result p1

    .line 129
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;->this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 130
    .line 131
    invoke-static {v3}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->access$getView$p(Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;)Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 132
    .line 133
    .line 134
    move-result-object v3

    .line 135
    invoke-virtual {v3}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 136
    .line 137
    .line 138
    move-result v3

    .line 139
    if-ge p1, v3, :cond_5

    .line 140
    .line 141
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;->this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 142
    .line 143
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->getSelectionMenuConfig()Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;

    .line 144
    .line 145
    .line 146
    move-result-object p1

    .line 147
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->getCopyAsMarkdown()Z

    .line 148
    .line 149
    .line 150
    move-result p1

    .line 151
    if-eqz p1, :cond_3

    .line 152
    .line 153
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;->this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 154
    .line 155
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->getSelectionMenuConfig()Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;

    .line 156
    .line 157
    .line 158
    move-result-object p1

    .line 159
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->getCopyAsMarkdownLabel()Ljava/lang/String;

    .line 160
    .line 161
    .line 162
    move-result-object p1

    .line 163
    const/16 v3, 0x65

    .line 164
    .line 165
    invoke-interface {p2, v1, v0, v3, p1}, Landroid/view/Menu;->add(IIILjava/lang/CharSequence;)Landroid/view/MenuItem;

    .line 166
    .line 167
    .line 168
    :cond_3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;->this$0:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 169
    .line 170
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->access$getCustomItemTexts$p(Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;)Ljava/util/List;

    .line 171
    .line 172
    .line 173
    move-result-object p0

    .line 174
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 175
    .line 176
    .line 177
    move-result-object p0

    .line 178
    :goto_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 179
    .line 180
    .line 181
    move-result p1

    .line 182
    if-eqz p1, :cond_5

    .line 183
    .line 184
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 185
    .line 186
    .line 187
    move-result-object p1

    .line 188
    add-int/lit8 v0, v5, 0x1

    .line 189
    .line 190
    if-ltz v5, :cond_4

    .line 191
    .line 192
    check-cast p1, Ljava/lang/String;

    .line 193
    .line 194
    add-int/lit16 v1, v5, 0x7d1

    .line 195
    .line 196
    invoke-interface {p2, v2, v1, v5, p1}, Landroid/view/Menu;->add(IIILjava/lang/CharSequence;)Landroid/view/MenuItem;

    .line 197
    .line 198
    .line 199
    move-result-object p1

    .line 200
    const/4 v1, 0x2

    .line 201
    invoke-interface {p1, v1}, Landroid/view/MenuItem;->setShowAsAction(I)V

    .line 202
    .line 203
    .line 204
    move v5, v0

    .line 205
    goto :goto_1

    .line 206
    :cond_4
    invoke-static {}, Lq20;->l()V

    .line 207
    .line 208
    .line 209
    throw v4

    .line 210
    :cond_5
    const/4 p0, 0x1

    .line 211
    return p0
.end method
