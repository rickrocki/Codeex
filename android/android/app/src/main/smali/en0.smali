.class public final synthetic Len0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lhz0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Len0;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Len0;->X:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 6

    .line 1
    iget-byte v0, p0, Len0;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Len0;->X:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p0, Lhz0;

    .line 9
    .line 10
    check-cast p1, Ljava/lang/String;

    .line 11
    .line 12
    check-cast p2, Ljava/lang/String;

    .line 13
    .line 14
    check-cast p3, Ljava/lang/Integer;

    .line 15
    .line 16
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 17
    .line 18
    .line 19
    move-result p3

    .line 20
    check-cast p4, Ljava/lang/Integer;

    .line 21
    .line 22
    invoke-virtual {p4}, Ljava/lang/Integer;->intValue()I

    .line 23
    .line 24
    .line 25
    move-result p4

    .line 26
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->c(Lhz0;Ljava/lang/String;Ljava/lang/String;II)Ln13;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    return-object p0

    .line 31
    :pswitch_0
    check-cast p0, Lnu0;

    .line 32
    .line 33
    check-cast p1, Landroid/database/sqlite/SQLiteDatabase;

    .line 34
    .line 35
    check-cast p2, Landroid/database/sqlite/SQLiteCursorDriver;

    .line 36
    .line 37
    check-cast p3, Ljava/lang/String;

    .line 38
    .line 39
    check-cast p4, Landroid/database/sqlite/SQLiteQuery;

    .line 40
    .line 41
    new-instance p1, Lny0;

    .line 42
    .line 43
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    .line 45
    .line 46
    invoke-direct {p1, p4}, Lny0;-><init>(Landroid/database/sqlite/SQLiteProgram;)V

    .line 47
    .line 48
    .line 49
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 50
    .line 51
    check-cast p0, Lyr2;

    .line 52
    .line 53
    iget-object v0, p0, Lyr2;->Z:[I

    .line 54
    .line 55
    array-length v0, v0

    .line 56
    const/4 v1, 0x1

    .line 57
    move v2, v1

    .line 58
    :goto_0
    if-ge v2, v0, :cond_5

    .line 59
    .line 60
    iget-object v3, p0, Lyr2;->Z:[I

    .line 61
    .line 62
    aget v3, v3, v2

    .line 63
    .line 64
    if-eq v3, v1, :cond_3

    .line 65
    .line 66
    const/4 v4, 0x2

    .line 67
    if-eq v3, v4, :cond_2

    .line 68
    .line 69
    const/4 v4, 0x3

    .line 70
    if-eq v3, v4, :cond_1

    .line 71
    .line 72
    const/4 v4, 0x4

    .line 73
    if-eq v3, v4, :cond_0

    .line 74
    .line 75
    const/4 v4, 0x5

    .line 76
    if-ne v3, v4, :cond_4

    .line 77
    .line 78
    invoke-interface {p1, v2}, Lvr2;->X(I)V

    .line 79
    .line 80
    .line 81
    goto :goto_1

    .line 82
    :cond_0
    iget-object v3, p0, Lyr2;->d0:[[B

    .line 83
    .line 84
    aget-object v3, v3, v2

    .line 85
    .line 86
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 87
    .line 88
    .line 89
    invoke-interface {p1, v2, v3}, Lvr2;->A(I[B)V

    .line 90
    .line 91
    .line 92
    goto :goto_1

    .line 93
    :cond_1
    iget-object v3, p0, Lyr2;->c0:[Ljava/lang/String;

    .line 94
    .line 95
    aget-object v3, v3, v2

    .line 96
    .line 97
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 98
    .line 99
    .line 100
    invoke-interface {p1, v2, v3}, Lvr2;->i(ILjava/lang/String;)V

    .line 101
    .line 102
    .line 103
    goto :goto_1

    .line 104
    :cond_2
    iget-object v3, p0, Lyr2;->b0:[D

    .line 105
    .line 106
    aget-wide v4, v3, v2

    .line 107
    .line 108
    invoke-interface {p1, v2, v4, v5}, Lvr2;->l(ID)V

    .line 109
    .line 110
    .line 111
    goto :goto_1

    .line 112
    :cond_3
    iget-object v3, p0, Lyr2;->a0:[J

    .line 113
    .line 114
    aget-wide v4, v3, v2

    .line 115
    .line 116
    invoke-interface {p1, v2, v4, v5}, Lvr2;->u(IJ)V

    .line 117
    .line 118
    .line 119
    :cond_4
    :goto_1
    add-int/lit8 v2, v2, 0x1

    .line 120
    .line 121
    goto :goto_0

    .line 122
    :cond_5
    new-instance p0, Landroid/database/sqlite/SQLiteCursor;

    .line 123
    .line 124
    invoke-direct {p0, p2, p3, p4}, Landroid/database/sqlite/SQLiteCursor;-><init>(Landroid/database/sqlite/SQLiteCursorDriver;Ljava/lang/String;Landroid/database/sqlite/SQLiteQuery;)V

    .line 125
    .line 126
    .line 127
    return-object p0

    .line 128
    :pswitch_1
    check-cast p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 129
    .line 130
    check-cast p1, Ljava/lang/String;

    .line 131
    .line 132
    check-cast p2, Ljava/lang/String;

    .line 133
    .line 134
    check-cast p3, Ljava/lang/Integer;

    .line 135
    .line 136
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 137
    .line 138
    .line 139
    move-result p3

    .line 140
    check-cast p4, Ljava/lang/Integer;

    .line 141
    .line 142
    invoke-virtual {p4}, Ljava/lang/Integer;->intValue()I

    .line 143
    .line 144
    .line 145
    move-result p4

    .line 146
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->g(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;Ljava/lang/String;II)Ln13;

    .line 147
    .line 148
    .line 149
    move-result-object p0

    .line 150
    return-object p0

    .line 151
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
