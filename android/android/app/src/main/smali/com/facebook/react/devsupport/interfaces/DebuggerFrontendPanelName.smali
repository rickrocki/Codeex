.class public final enum Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $ENTRIES:Lkotlin/enums/EnumEntries;

.field private static final synthetic $VALUES:[Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

.field public static final enum CONSOLE:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

.field public static final enum MEMORY:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

.field public static final enum NETWORK:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

.field public static final enum PERFORMANCE:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

.field public static final enum REACT_COMPONENTS:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

.field public static final enum REACT_PROFILER:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

.field public static final enum SOURCES:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

.field public static final enum WELCOME:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;


# instance fields
.field private final internalName:Ljava/lang/String;


# direct methods
.method private static final synthetic $values()[Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;
    .locals 8

    .line 1
    sget-object v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->CONSOLE:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 2
    .line 3
    sget-object v1, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->MEMORY:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 4
    .line 5
    sget-object v2, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->NETWORK:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 6
    .line 7
    sget-object v3, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->PERFORMANCE:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 8
    .line 9
    sget-object v4, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->REACT_COMPONENTS:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 10
    .line 11
    sget-object v5, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->REACT_PROFILER:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 12
    .line 13
    sget-object v6, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->SOURCES:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 14
    .line 15
    sget-object v7, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->WELCOME:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 16
    .line 17
    filled-new-array/range {v0 .. v7}, [Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const-string v2, "console"

    .line 5
    .line 6
    const-string v3, "CONSOLE"

    .line 7
    .line 8
    invoke-direct {v0, v3, v1, v2}, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    .line 9
    .line 10
    .line 11
    sput-object v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->CONSOLE:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 12
    .line 13
    new-instance v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 14
    .line 15
    const/4 v1, 0x1

    .line 16
    const-string v2, "heap-profiler"

    .line 17
    .line 18
    const-string v3, "MEMORY"

    .line 19
    .line 20
    invoke-direct {v0, v3, v1, v2}, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    .line 21
    .line 22
    .line 23
    sput-object v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->MEMORY:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 24
    .line 25
    new-instance v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 26
    .line 27
    const/4 v1, 0x2

    .line 28
    const-string v2, "network"

    .line 29
    .line 30
    const-string v3, "NETWORK"

    .line 31
    .line 32
    invoke-direct {v0, v3, v1, v2}, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    .line 33
    .line 34
    .line 35
    sput-object v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->NETWORK:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 36
    .line 37
    new-instance v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 38
    .line 39
    const/4 v1, 0x3

    .line 40
    const-string v2, "timeline"

    .line 41
    .line 42
    const-string v3, "PERFORMANCE"

    .line 43
    .line 44
    invoke-direct {v0, v3, v1, v2}, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    .line 45
    .line 46
    .line 47
    sput-object v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->PERFORMANCE:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 48
    .line 49
    new-instance v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 50
    .line 51
    const/4 v1, 0x4

    .line 52
    const-string v2, "react-devtools-components"

    .line 53
    .line 54
    const-string v3, "REACT_COMPONENTS"

    .line 55
    .line 56
    invoke-direct {v0, v3, v1, v2}, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    .line 57
    .line 58
    .line 59
    sput-object v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->REACT_COMPONENTS:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 60
    .line 61
    new-instance v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 62
    .line 63
    const/4 v1, 0x5

    .line 64
    const-string v2, "react-devtools-profiler"

    .line 65
    .line 66
    const-string v3, "REACT_PROFILER"

    .line 67
    .line 68
    invoke-direct {v0, v3, v1, v2}, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    .line 69
    .line 70
    .line 71
    sput-object v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->REACT_PROFILER:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 72
    .line 73
    new-instance v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 74
    .line 75
    const/4 v1, 0x6

    .line 76
    const-string v2, "sources"

    .line 77
    .line 78
    const-string v3, "SOURCES"

    .line 79
    .line 80
    invoke-direct {v0, v3, v1, v2}, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    .line 81
    .line 82
    .line 83
    sput-object v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->SOURCES:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 84
    .line 85
    new-instance v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 86
    .line 87
    const/4 v1, 0x7

    .line 88
    const-string v2, "rn-welcome"

    .line 89
    .line 90
    const-string v3, "WELCOME"

    .line 91
    .line 92
    invoke-direct {v0, v3, v1, v2}, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    .line 93
    .line 94
    .line 95
    sput-object v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->WELCOME:Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 96
    .line 97
    invoke-static {}, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->$values()[Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 98
    .line 99
    .line 100
    move-result-object v0

    .line 101
    sput-object v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->$VALUES:[Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 102
    .line 103
    invoke-static {v0}, Lg04;->a([Ljava/lang/Enum;)Ljn0;

    .line 104
    .line 105
    .line 106
    move-result-object v0

    .line 107
    sput-object v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 108
    .line 109
    return-void
.end method

.method private constructor <init>(Ljava/lang/String;ILjava/lang/String;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 2
    .line 3
    .line 4
    iput-object p3, p0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->internalName:Ljava/lang/String;

    .line 5
    .line 6
    return-void
.end method

.method public static getEntries()Lkotlin/enums/EnumEntries;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/enums/EnumEntries;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    return-object v0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;
    .locals 1

    .line 1
    const-class v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->$VALUES:[Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;

    .line 8
    .line 9
    return-object v0
.end method


# virtual methods
.method public final getInternalName()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->internalName:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/interfaces/DebuggerFrontendPanelName;->internalName:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method
