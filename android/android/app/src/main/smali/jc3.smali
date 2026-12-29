.class public final enum Ljc3;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final enum X:Ljc3;

.field public static final enum Y:Ljc3;

.field public static final enum Z:Ljc3;

.field public static final enum a0:Ljc3;

.field public static final enum b0:Ljc3;

.field public static final enum c0:Ljc3;

.field public static final enum d0:Ljc3;

.field public static final enum e0:Ljc3;

.field public static final enum f0:Ljc3;

.field public static final synthetic g0:[Ljc3;


# instance fields
.field public final W:B


# direct methods
.method static constructor <clinit>()V
    .locals 13

    .line 1
    new-instance v0, Ljc3;

    .line 2
    .line 3
    const-string v1, "AUTO"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2, v2}, Ljc3;-><init>(Ljava/lang/String;II)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Ljc3;->X:Ljc3;

    .line 10
    .line 11
    new-instance v1, Ljc3;

    .line 12
    .line 13
    const-string v2, "FLEX_START"

    .line 14
    .line 15
    const/4 v3, 0x1

    .line 16
    invoke-direct {v1, v2, v3, v3}, Ljc3;-><init>(Ljava/lang/String;II)V

    .line 17
    .line 18
    .line 19
    sput-object v1, Ljc3;->Y:Ljc3;

    .line 20
    .line 21
    new-instance v2, Ljc3;

    .line 22
    .line 23
    const-string v3, "CENTER"

    .line 24
    .line 25
    const/4 v4, 0x2

    .line 26
    invoke-direct {v2, v3, v4, v4}, Ljc3;-><init>(Ljava/lang/String;II)V

    .line 27
    .line 28
    .line 29
    sput-object v2, Ljc3;->Z:Ljc3;

    .line 30
    .line 31
    new-instance v3, Ljc3;

    .line 32
    .line 33
    const-string v4, "FLEX_END"

    .line 34
    .line 35
    const/4 v5, 0x3

    .line 36
    invoke-direct {v3, v4, v5, v5}, Ljc3;-><init>(Ljava/lang/String;II)V

    .line 37
    .line 38
    .line 39
    sput-object v3, Ljc3;->a0:Ljc3;

    .line 40
    .line 41
    new-instance v4, Ljc3;

    .line 42
    .line 43
    const-string v5, "STRETCH"

    .line 44
    .line 45
    const/4 v6, 0x4

    .line 46
    invoke-direct {v4, v5, v6, v6}, Ljc3;-><init>(Ljava/lang/String;II)V

    .line 47
    .line 48
    .line 49
    sput-object v4, Ljc3;->b0:Ljc3;

    .line 50
    .line 51
    new-instance v5, Ljc3;

    .line 52
    .line 53
    const-string v6, "BASELINE"

    .line 54
    .line 55
    const/4 v7, 0x5

    .line 56
    invoke-direct {v5, v6, v7, v7}, Ljc3;-><init>(Ljava/lang/String;II)V

    .line 57
    .line 58
    .line 59
    sput-object v5, Ljc3;->c0:Ljc3;

    .line 60
    .line 61
    new-instance v6, Ljc3;

    .line 62
    .line 63
    const-string v7, "SPACE_BETWEEN"

    .line 64
    .line 65
    const/4 v8, 0x6

    .line 66
    invoke-direct {v6, v7, v8, v8}, Ljc3;-><init>(Ljava/lang/String;II)V

    .line 67
    .line 68
    .line 69
    sput-object v6, Ljc3;->d0:Ljc3;

    .line 70
    .line 71
    new-instance v7, Ljc3;

    .line 72
    .line 73
    const-string v8, "SPACE_AROUND"

    .line 74
    .line 75
    const/4 v9, 0x7

    .line 76
    invoke-direct {v7, v8, v9, v9}, Ljc3;-><init>(Ljava/lang/String;II)V

    .line 77
    .line 78
    .line 79
    sput-object v7, Ljc3;->e0:Ljc3;

    .line 80
    .line 81
    new-instance v8, Ljc3;

    .line 82
    .line 83
    const-string v9, "SPACE_EVENLY"

    .line 84
    .line 85
    const/16 v10, 0x8

    .line 86
    .line 87
    invoke-direct {v8, v9, v10, v10}, Ljc3;-><init>(Ljava/lang/String;II)V

    .line 88
    .line 89
    .line 90
    sput-object v8, Ljc3;->f0:Ljc3;

    .line 91
    .line 92
    new-instance v9, Ljc3;

    .line 93
    .line 94
    const-string v10, "START"

    .line 95
    .line 96
    const/16 v11, 0x9

    .line 97
    .line 98
    invoke-direct {v9, v10, v11, v11}, Ljc3;-><init>(Ljava/lang/String;II)V

    .line 99
    .line 100
    .line 101
    new-instance v10, Ljc3;

    .line 102
    .line 103
    const-string v11, "END"

    .line 104
    .line 105
    const/16 v12, 0xa

    .line 106
    .line 107
    invoke-direct {v10, v11, v12, v12}, Ljc3;-><init>(Ljava/lang/String;II)V

    .line 108
    .line 109
    .line 110
    filled-new-array/range {v0 .. v10}, [Ljc3;

    .line 111
    .line 112
    .line 113
    move-result-object v0

    .line 114
    sput-object v0, Ljc3;->g0:[Ljc3;

    .line 115
    .line 116
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;II)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 2
    .line 3
    .line 4
    iput-byte p3, p0, Ljc3;->W:B

    .line 5
    .line 6
    return-void
.end method

.method public static valueOf(Ljava/lang/String;)Ljc3;
    .locals 1

    .line 1
    const-class v0, Ljc3;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljc3;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Ljc3;
    .locals 1

    .line 1
    sget-object v0, Ljc3;->g0:[Ljc3;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Ljc3;

    .line 8
    .line 9
    return-object v0
.end method
