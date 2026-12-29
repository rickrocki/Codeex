.class public final enum Lrq1;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final enum W:Lrq1;

.field public static final enum X:Lrq1;

.field public static final enum Y:Lrq1;

.field public static final enum Z:Lrq1;

.field public static final enum a0:Lrq1;

.field public static final synthetic b0:[Lrq1;


# direct methods
.method static constructor <clinit>()V
    .locals 14

    .line 1
    new-instance v0, Lrq1;

    .line 2
    .line 3
    const-string v1, "OnCloseToDalvikHeapLimit"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lrq1;->W:Lrq1;

    .line 10
    .line 11
    new-instance v1, Lrq1;

    .line 12
    .line 13
    const-string v2, "OnSystemMemoryCriticallyLowWhileAppInForeground"

    .line 14
    .line 15
    const/4 v3, 0x1

    .line 16
    invoke-direct {v1, v2, v3}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 17
    .line 18
    .line 19
    sput-object v1, Lrq1;->X:Lrq1;

    .line 20
    .line 21
    new-instance v2, Lrq1;

    .line 22
    .line 23
    const-string v3, "OnSystemLowMemoryWhileAppInForeground"

    .line 24
    .line 25
    const/4 v4, 0x2

    .line 26
    invoke-direct {v2, v3, v4}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 27
    .line 28
    .line 29
    sput-object v2, Lrq1;->Y:Lrq1;

    .line 30
    .line 31
    new-instance v3, Lrq1;

    .line 32
    .line 33
    const-string v4, "OnSystemLowMemoryWhileAppInBackgroundLowSeverity"

    .line 34
    .line 35
    const/4 v5, 0x3

    .line 36
    invoke-direct {v3, v4, v5}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 37
    .line 38
    .line 39
    sput-object v3, Lrq1;->Z:Lrq1;

    .line 40
    .line 41
    new-instance v4, Lrq1;

    .line 42
    .line 43
    const-string v5, "OnSystemModerateMemory"

    .line 44
    .line 45
    const/4 v6, 0x4

    .line 46
    invoke-direct {v4, v5, v6}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 47
    .line 48
    .line 49
    new-instance v5, Lrq1;

    .line 50
    .line 51
    const-string v6, "OnAppBackgrounded"

    .line 52
    .line 53
    const/4 v7, 0x5

    .line 54
    invoke-direct {v5, v6, v7}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 55
    .line 56
    .line 57
    sput-object v5, Lrq1;->a0:Lrq1;

    .line 58
    .line 59
    new-instance v6, Lrq1;

    .line 60
    .line 61
    const-string v7, "OnJavaMemoryRed"

    .line 62
    .line 63
    const/4 v8, 0x6

    .line 64
    invoke-direct {v6, v7, v8}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 65
    .line 66
    .line 67
    new-instance v7, Lrq1;

    .line 68
    .line 69
    const-string v8, "OnJavaMemoryYellow"

    .line 70
    .line 71
    const/4 v9, 0x7

    .line 72
    invoke-direct {v7, v8, v9}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 73
    .line 74
    .line 75
    new-instance v8, Lrq1;

    .line 76
    .line 77
    const-string v9, "OnSystemMemoryRed"

    .line 78
    .line 79
    const/16 v10, 0x8

    .line 80
    .line 81
    invoke-direct {v8, v9, v10}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 82
    .line 83
    .line 84
    new-instance v9, Lrq1;

    .line 85
    .line 86
    const-string v10, "OnSystemMemoryYellow"

    .line 87
    .line 88
    const/16 v11, 0x9

    .line 89
    .line 90
    invoke-direct {v9, v10, v11}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 91
    .line 92
    .line 93
    new-instance v10, Lrq1;

    .line 94
    .line 95
    const-string v11, "OnAddressSpaceMemoryRed"

    .line 96
    .line 97
    const/16 v12, 0xa

    .line 98
    .line 99
    invoke-direct {v10, v11, v12}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 100
    .line 101
    .line 102
    new-instance v11, Lrq1;

    .line 103
    .line 104
    const-string v12, "OnSystemUiHidden"

    .line 105
    .line 106
    const/16 v13, 0xb

    .line 107
    .line 108
    invoke-direct {v11, v12, v13}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 109
    .line 110
    .line 111
    filled-new-array/range {v0 .. v11}, [Lrq1;

    .line 112
    .line 113
    .line 114
    move-result-object v0

    .line 115
    sput-object v0, Lrq1;->b0:[Lrq1;

    .line 116
    .line 117
    return-void
.end method

.method public static valueOf(Ljava/lang/String;)Lrq1;
    .locals 1

    .line 1
    const-class v0, Lrq1;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lrq1;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lrq1;
    .locals 1

    .line 1
    sget-object v0, Lrq1;->b0:[Lrq1;

    .line 2
    .line 3
    invoke-virtual {v0}, [Lrq1;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lrq1;

    .line 8
    .line 9
    return-object v0
.end method
