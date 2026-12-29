.class Lcom/horcrux/svg/TextLayoutAlgorithm$1TextLengthResolver;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/horcrux/svg/TextLayoutAlgorithm;->layoutText(Lcom/horcrux/svg/TextLayoutAlgorithm$LayoutInput;)[Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = "TextLengthResolver"
.end annotation


# instance fields
.field global:I

.field final synthetic this$0:Lcom/horcrux/svg/TextLayoutAlgorithm;

.field final synthetic val$result:[Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;


# direct methods
.method public constructor <init>(Lcom/horcrux/svg/TextLayoutAlgorithm;[Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/horcrux/svg/TextLayoutAlgorithm$1TextLengthResolver;->this$0:Lcom/horcrux/svg/TextLayoutAlgorithm;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/horcrux/svg/TextLayoutAlgorithm$1TextLengthResolver;->val$result:[Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public static bridge synthetic a(Lcom/horcrux/svg/TextLayoutAlgorithm$1TextLengthResolver;Lcom/horcrux/svg/TextView;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/horcrux/svg/TextLayoutAlgorithm$1TextLengthResolver;->resolveTextLength(Lcom/horcrux/svg/TextView;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private resolveTextLength(Lcom/horcrux/svg/TextView;)V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    move-result-object v2

    .line 9
    iget-object v3, v1, Lcom/horcrux/svg/TextView;->mTextLength:Lcom/horcrux/svg/SVGLength;

    .line 10
    .line 11
    if-eqz v3, :cond_0

    .line 12
    .line 13
    const/4 v3, 0x1

    .line 14
    goto :goto_0

    .line 15
    :cond_0
    const/4 v3, 0x0

    .line 16
    :goto_0
    const-class v6, Lcom/horcrux/svg/TSpanView;

    .line 17
    .line 18
    if-ne v2, v6, :cond_9

    .line 19
    .line 20
    if-eqz v3, :cond_9

    .line 21
    .line 22
    move-object v2, v1

    .line 23
    check-cast v2, Lcom/horcrux/svg/TSpanView;

    .line 24
    .line 25
    iget-object v3, v2, Lcom/horcrux/svg/TSpanView;->mContent:Ljava/lang/String;

    .line 26
    .line 27
    iget v6, v0, Lcom/horcrux/svg/TextLayoutAlgorithm$1TextLengthResolver;->global:I

    .line 28
    .line 29
    if-nez v3, :cond_1

    .line 30
    .line 31
    const/4 v3, 0x0

    .line 32
    goto :goto_1

    .line 33
    :cond_1
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 34
    .line 35
    .line 36
    move-result v3

    .line 37
    :goto_1
    add-int/2addr v3, v6

    .line 38
    const-wide/high16 v9, -0x10000000000000L    # Double.NEGATIVE_INFINITY

    .line 39
    .line 40
    move v11, v6

    .line 41
    const-wide/high16 v12, 0x7ff0000000000000L    # Double.POSITIVE_INFINITY

    .line 42
    .line 43
    :goto_2
    if-gt v11, v3, :cond_3

    .line 44
    .line 45
    iget-object v14, v0, Lcom/horcrux/svg/TextLayoutAlgorithm$1TextLengthResolver;->val$result:[Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;

    .line 46
    .line 47
    aget-object v15, v14, v6

    .line 48
    .line 49
    iget-boolean v4, v15, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->addressable:Z

    .line 50
    .line 51
    if-nez v4, :cond_2

    .line 52
    .line 53
    move/from16 v18, v6

    .line 54
    .line 55
    goto :goto_3

    .line 56
    :cond_2
    iget-char v4, v15, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->character:C

    .line 57
    .line 58
    const/16 v15, 0xa

    .line 59
    .line 60
    if-eq v4, v15, :cond_9

    .line 61
    .line 62
    const/16 v15, 0xd

    .line 63
    .line 64
    if-eq v4, v15, :cond_9

    .line 65
    .line 66
    aget-object v4, v14, v11

    .line 67
    .line 68
    iget-wide v14, v4, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->x:D

    .line 69
    .line 70
    iget-wide v7, v4, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->advance:D

    .line 71
    .line 72
    add-double/2addr v7, v14

    .line 73
    move/from16 v18, v6

    .line 74
    .line 75
    invoke-static {v14, v15, v7, v8}, Ljava/lang/Math;->min(DD)D

    .line 76
    .line 77
    .line 78
    move-result-wide v5

    .line 79
    invoke-static {v12, v13, v5, v6}, Ljava/lang/Math;->min(DD)D

    .line 80
    .line 81
    .line 82
    move-result-wide v12

    .line 83
    invoke-static {v14, v15, v7, v8}, Ljava/lang/Math;->max(DD)D

    .line 84
    .line 85
    .line 86
    move-result-wide v5

    .line 87
    invoke-static {v9, v10, v5, v6}, Ljava/lang/Math;->max(DD)D

    .line 88
    .line 89
    .line 90
    move-result-wide v5

    .line 91
    move-wide v9, v5

    .line 92
    :goto_3
    add-int/lit8 v11, v11, 0x1

    .line 93
    .line 94
    move/from16 v6, v18

    .line 95
    .line 96
    goto :goto_2

    .line 97
    :cond_3
    move/from16 v18, v6

    .line 98
    .line 99
    const-wide/high16 v16, 0x7ff0000000000000L    # Double.POSITIVE_INFINITY

    .line 100
    .line 101
    cmpl-double v5, v12, v16

    .line 102
    .line 103
    if-eqz v5, :cond_9

    .line 104
    .line 105
    iget-object v5, v1, Lcom/horcrux/svg/TextView;->mTextLength:Lcom/horcrux/svg/SVGLength;

    .line 106
    .line 107
    iget-wide v5, v5, Lcom/horcrux/svg/SVGLength;->value:D

    .line 108
    .line 109
    sub-double/2addr v9, v12

    .line 110
    sub-double/2addr v5, v9

    .line 111
    const/4 v7, 0x0

    .line 112
    const/4 v8, 0x0

    .line 113
    const/4 v9, 0x0

    .line 114
    :goto_4
    invoke-virtual {v1}, Landroid/view/ViewGroup;->getChildCount()I

    .line 115
    .line 116
    .line 117
    move-result v10

    .line 118
    if-ge v7, v10, :cond_6

    .line 119
    .line 120
    invoke-virtual {v1, v7}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 121
    .line 122
    .line 123
    move-result-object v10

    .line 124
    check-cast v10, Lcom/horcrux/svg/TextPathView;

    .line 125
    .line 126
    iget-object v10, v10, Lcom/horcrux/svg/TextView;->mTextLength:Lcom/horcrux/svg/SVGLength;

    .line 127
    .line 128
    if-nez v10, :cond_5

    .line 129
    .line 130
    iget-object v10, v2, Lcom/horcrux/svg/TSpanView;->mContent:Ljava/lang/String;

    .line 131
    .line 132
    if-nez v10, :cond_4

    .line 133
    .line 134
    const/4 v10, 0x0

    .line 135
    goto :goto_5

    .line 136
    :cond_4
    invoke-virtual {v10}, Ljava/lang/String;->length()I

    .line 137
    .line 138
    .line 139
    move-result v10

    .line 140
    :goto_5
    add-int/2addr v8, v10

    .line 141
    goto :goto_6

    .line 142
    :cond_5
    iget-object v10, v0, Lcom/horcrux/svg/TextLayoutAlgorithm$1TextLengthResolver;->val$result:[Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;

    .line 143
    .line 144
    aget-object v10, v10, v8

    .line 145
    .line 146
    const/4 v4, 0x1

    .line 147
    iput-boolean v4, v10, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->firstCharacterInResolvedDescendant:Z

    .line 148
    .line 149
    add-int/lit8 v9, v9, 0x1

    .line 150
    .line 151
    :goto_6
    add-int/lit8 v7, v7, 0x1

    .line 152
    .line 153
    goto :goto_4

    .line 154
    :cond_6
    const/4 v4, 0x1

    .line 155
    sub-int/2addr v9, v4

    .line 156
    add-int/2addr v9, v8

    .line 157
    int-to-double v1, v9

    .line 158
    div-double/2addr v5, v1

    .line 159
    const-wide/16 v1, 0x0

    .line 160
    .line 161
    move/from16 v4, v18

    .line 162
    .line 163
    :goto_7
    if-gt v4, v3, :cond_9

    .line 164
    .line 165
    iget-object v7, v0, Lcom/horcrux/svg/TextLayoutAlgorithm$1TextLengthResolver;->val$result:[Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;

    .line 166
    .line 167
    aget-object v7, v7, v4

    .line 168
    .line 169
    iget-wide v8, v7, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->x:D

    .line 170
    .line 171
    add-double/2addr v8, v1

    .line 172
    iput-wide v8, v7, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->x:D

    .line 173
    .line 174
    iget-boolean v8, v7, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->middle:Z

    .line 175
    .line 176
    if-nez v8, :cond_8

    .line 177
    .line 178
    iget-boolean v8, v7, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->resolved:Z

    .line 179
    .line 180
    if-eqz v8, :cond_7

    .line 181
    .line 182
    iget-boolean v7, v7, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->firstCharacterInResolvedDescendant:Z

    .line 183
    .line 184
    if-eqz v7, :cond_8

    .line 185
    .line 186
    :cond_7
    add-double/2addr v1, v5

    .line 187
    :cond_8
    add-int/lit8 v4, v4, 0x1

    .line 188
    .line 189
    goto :goto_7

    .line 190
    :cond_9
    return-void
.end method
