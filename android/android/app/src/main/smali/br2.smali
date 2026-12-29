.class public final synthetic Lbr2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/swmansion/enriched/markdown/styles/StyleConfig;


# direct methods
.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lbr2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lbr2;->X:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 1

    .line 1
    iget-byte v0, p0, Lbr2;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lbr2;->X:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->y(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0

    .line 13
    :pswitch_0
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->l(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0

    .line 18
    :pswitch_1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->i(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_2
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->d(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    return-object p0

    .line 28
    :pswitch_3
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->o(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0

    .line 33
    :pswitch_4
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->x(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/InlineImageStyle;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    return-object p0

    .line 38
    :pswitch_5
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->q(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/VideoStyle;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0

    .line 43
    :pswitch_6
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->v(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    return-object p0

    .line 48
    :pswitch_7
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->r(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/UnderlineStyle;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0

    .line 53
    :pswitch_8
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->w(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    return-object p0

    .line 58
    :pswitch_9
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->z(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    return-object p0

    .line 63
    :pswitch_a
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->t(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/StrongStyle;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    return-object p0

    .line 68
    :pswitch_b
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->b(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Z

    .line 69
    .line 70
    .line 71
    move-result p0

    .line 72
    :goto_0
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    return-object p0

    .line 77
    :pswitch_c
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->f(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Ljava/util/List;

    .line 78
    .line 79
    .line 80
    move-result-object p0

    .line 81
    return-object p0

    .line 82
    :pswitch_d
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->a(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/LinkStyle;

    .line 83
    .line 84
    .line 85
    move-result-object p0

    .line 86
    return-object p0

    .line 87
    :pswitch_e
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->u(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)[Landroid/graphics/Typeface;

    .line 88
    .line 89
    .line 90
    move-result-object p0

    .line 91
    return-object p0

    .line 92
    :pswitch_f
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->B(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Z

    .line 93
    .line 94
    .line 95
    move-result p0

    .line 96
    goto :goto_0

    .line 97
    :pswitch_10
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->n(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/CodeStyle;

    .line 98
    .line 99
    .line 100
    move-result-object p0

    .line 101
    return-object p0

    .line 102
    :pswitch_11
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->k(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Landroid/graphics/Typeface;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    return-object p0

    .line 107
    :pswitch_12
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->j(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Landroid/graphics/Typeface;

    .line 108
    .line 109
    .line 110
    move-result-object p0

    .line 111
    return-object p0

    .line 112
    :pswitch_13
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->e(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/HighlightStyle;

    .line 113
    .line 114
    .line 115
    move-result-object p0

    .line 116
    return-object p0

    .line 117
    :pswitch_14
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->s(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/SubscriptStyle;

    .line 118
    .line 119
    .line 120
    move-result-object p0

    .line 121
    return-object p0

    .line 122
    :pswitch_15
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->C(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;

    .line 123
    .line 124
    .line 125
    move-result-object p0

    .line 126
    return-object p0

    .line 127
    :pswitch_16
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->m(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;

    .line 128
    .line 129
    .line 130
    move-result-object p0

    .line 131
    return-object p0

    .line 132
    :pswitch_17
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->p(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/InlineMathStyle;

    .line 133
    .line 134
    .line 135
    move-result-object p0

    .line 136
    return-object p0

    .line 137
    :pswitch_18
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->c(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 138
    .line 139
    .line 140
    move-result-object p0

    .line 141
    return-object p0

    .line 142
    :pswitch_19
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->h(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)[Lcom/swmansion/enriched/markdown/styles/HeadingStyle;

    .line 143
    .line 144
    .line 145
    move-result-object p0

    .line 146
    return-object p0

    .line 147
    :pswitch_1a
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->g(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 148
    .line 149
    .line 150
    move-result-object p0

    .line 151
    return-object p0

    .line 152
    :pswitch_1b
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->A(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 153
    .line 154
    .line 155
    move-result-object p0

    .line 156
    return-object p0

    .line 157
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1b
        :pswitch_1a
        :pswitch_19
        :pswitch_18
        :pswitch_17
        :pswitch_16
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
