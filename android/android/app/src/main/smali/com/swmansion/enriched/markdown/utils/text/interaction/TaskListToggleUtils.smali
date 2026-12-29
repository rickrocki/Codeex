.class public final Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListToggleUtils;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListToggleUtils;

.field private static final TASK_PATTERN:Ltc2;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListToggleUtils;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListToggleUtils;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListToggleUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListToggleUtils;

    .line 7
    .line 8
    new-instance v0, Ltc2;

    .line 9
    .line 10
    invoke-direct {v0}, Ltc2;-><init>()V

    .line 11
    .line 12
    .line 13
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListToggleUtils;->TASK_PATTERN:Ltc2;

    .line 14
    .line 15
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final toggleAtIndex(Ljava/lang/String;IZ)Ljava/lang/String;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListToggleUtils;->TASK_PATTERN:Ltc2;

    .line 5
    .line 6
    invoke-static {p0, p1}, Ltc2;->a(Ltc2;Ljava/lang/String;)Lzr0;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-static {p0}, Lxj2;->g(Luj2;)Ljava/util/List;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    if-ltz p2, :cond_3

    .line 15
    .line 16
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-ge p2, v0, :cond_3

    .line 21
    .line 22
    invoke-interface {p0, p2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    check-cast p0, Lhp1;

    .line 27
    .line 28
    check-cast p0, Ljp1;

    .line 29
    .line 30
    iget-object p2, p0, Ljp1;->c:Lip1;

    .line 31
    .line 32
    if-nez p2, :cond_0

    .line 33
    .line 34
    new-instance p2, Lip1;

    .line 35
    .line 36
    invoke-direct {p2, p0}, Lip1;-><init>(Ljp1;)V

    .line 37
    .line 38
    .line 39
    iput-object p2, p0, Ljp1;->c:Lip1;

    .line 40
    .line 41
    :cond_0
    const/4 v0, 0x1

    .line 42
    invoke-virtual {p2, v0}, Lip1;->get(I)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object p2

    .line 46
    check-cast p2, Ljava/lang/String;

    .line 47
    .line 48
    if-eqz p3, :cond_1

    .line 49
    .line 50
    const-string p3, "x"

    .line 51
    .line 52
    goto :goto_0

    .line 53
    :cond_1
    const-string p3, " "

    .line 54
    .line 55
    :goto_0
    new-instance v1, Ljava/lang/StringBuilder;

    .line 56
    .line 57
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 58
    .line 59
    .line 60
    invoke-virtual {v1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    const-string p2, "["

    .line 64
    .line 65
    invoke-virtual {v1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    invoke-virtual {v1, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    const-string p2, "]"

    .line 72
    .line 73
    invoke-virtual {v1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 77
    .line 78
    .line 79
    move-result-object p2

    .line 80
    iget-object p0, p0, Ljp1;->a:Ljava/util/regex/Matcher;

    .line 81
    .line 82
    invoke-virtual {p0}, Ljava/util/regex/Matcher;->start()I

    .line 83
    .line 84
    .line 85
    move-result p3

    .line 86
    invoke-virtual {p0}, Ljava/util/regex/Matcher;->end()I

    .line 87
    .line 88
    .line 89
    move-result p0

    .line 90
    invoke-static {p3, p0}, Lhw3;->i(II)Lof1;

    .line 91
    .line 92
    .line 93
    move-result-object p0

    .line 94
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 95
    .line 96
    .line 97
    iget p3, p0, Lmf1;->W:I

    .line 98
    .line 99
    iget p0, p0, Lmf1;->X:I

    .line 100
    .line 101
    add-int/2addr p0, v0

    .line 102
    if-lt p0, p3, :cond_2

    .line 103
    .line 104
    new-instance v0, Ljava/lang/StringBuilder;

    .line 105
    .line 106
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 107
    .line 108
    .line 109
    const/4 v1, 0x0

    .line 110
    invoke-virtual {v0, p1, v1, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;II)Ljava/lang/StringBuilder;

    .line 111
    .line 112
    .line 113
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;)Ljava/lang/StringBuilder;

    .line 114
    .line 115
    .line 116
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 117
    .line 118
    .line 119
    move-result p2

    .line 120
    invoke-virtual {v0, p1, p0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;II)Ljava/lang/StringBuilder;

    .line 121
    .line 122
    .line 123
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 124
    .line 125
    .line 126
    move-result-object p0

    .line 127
    return-object p0

    .line 128
    :cond_2
    const-string p1, ") is less than start index ("

    .line 129
    .line 130
    const-string p2, ")."

    .line 131
    .line 132
    const-string v0, "End index ("

    .line 133
    .line 134
    invoke-static {v0, p1, p0, p3, p2}, Lc70;->k(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/String;

    .line 135
    .line 136
    .line 137
    move-result-object p0

    .line 138
    invoke-static {p0}, Lyt2;->f(Ljava/lang/String;)V

    .line 139
    .line 140
    .line 141
    const/4 p0, 0x0

    .line 142
    return-object p0

    .line 143
    :cond_3
    return-object p1
.end method
