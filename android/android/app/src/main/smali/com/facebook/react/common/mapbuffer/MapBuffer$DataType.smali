.class public final enum Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/common/mapbuffer/MapBuffer;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x4019
    name = "DataType"
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $ENTRIES:Lkotlin/enums/EnumEntries;

.field private static final synthetic $VALUES:[Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

.field public static final enum BOOL:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

.field public static final enum DOUBLE:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

.field public static final enum DOUBLE_BUFFER:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

.field public static final enum INT:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

.field public static final enum INT_BUFFER:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

.field public static final enum LONG:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

.field public static final enum MAP:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

.field public static final enum MAP_BUFFER_LIST:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

.field public static final enum STRING:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;


# direct methods
.method private static final synthetic $values()[Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;
    .locals 9

    .line 1
    sget-object v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->BOOL:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 2
    .line 3
    sget-object v1, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->INT:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 4
    .line 5
    sget-object v2, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->DOUBLE:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 6
    .line 7
    sget-object v3, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->STRING:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 8
    .line 9
    sget-object v4, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->MAP:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 10
    .line 11
    sget-object v5, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->LONG:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 12
    .line 13
    sget-object v6, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->INT_BUFFER:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 14
    .line 15
    sget-object v7, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->DOUBLE_BUFFER:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 16
    .line 17
    sget-object v8, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->MAP_BUFFER_LIST:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 18
    .line 19
    filled-new-array/range {v0 .. v8}, [Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 2
    .line 3
    const-string v1, "BOOL"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;-><init>(Ljava/lang/String;I)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->BOOL:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 10
    .line 11
    new-instance v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 12
    .line 13
    const-string v1, "INT"

    .line 14
    .line 15
    const/4 v2, 0x1

    .line 16
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;-><init>(Ljava/lang/String;I)V

    .line 17
    .line 18
    .line 19
    sput-object v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->INT:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 20
    .line 21
    new-instance v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 22
    .line 23
    const-string v1, "DOUBLE"

    .line 24
    .line 25
    const/4 v2, 0x2

    .line 26
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;-><init>(Ljava/lang/String;I)V

    .line 27
    .line 28
    .line 29
    sput-object v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->DOUBLE:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 30
    .line 31
    new-instance v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 32
    .line 33
    const-string v1, "STRING"

    .line 34
    .line 35
    const/4 v2, 0x3

    .line 36
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;-><init>(Ljava/lang/String;I)V

    .line 37
    .line 38
    .line 39
    sput-object v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->STRING:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 40
    .line 41
    new-instance v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 42
    .line 43
    const-string v1, "MAP"

    .line 44
    .line 45
    const/4 v2, 0x4

    .line 46
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;-><init>(Ljava/lang/String;I)V

    .line 47
    .line 48
    .line 49
    sput-object v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->MAP:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 50
    .line 51
    new-instance v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 52
    .line 53
    const-string v1, "LONG"

    .line 54
    .line 55
    const/4 v2, 0x5

    .line 56
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;-><init>(Ljava/lang/String;I)V

    .line 57
    .line 58
    .line 59
    sput-object v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->LONG:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 60
    .line 61
    new-instance v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 62
    .line 63
    const-string v1, "INT_BUFFER"

    .line 64
    .line 65
    const/4 v2, 0x6

    .line 66
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;-><init>(Ljava/lang/String;I)V

    .line 67
    .line 68
    .line 69
    sput-object v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->INT_BUFFER:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 70
    .line 71
    new-instance v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 72
    .line 73
    const-string v1, "DOUBLE_BUFFER"

    .line 74
    .line 75
    const/4 v2, 0x7

    .line 76
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;-><init>(Ljava/lang/String;I)V

    .line 77
    .line 78
    .line 79
    sput-object v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->DOUBLE_BUFFER:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 80
    .line 81
    new-instance v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 82
    .line 83
    const-string v1, "MAP_BUFFER_LIST"

    .line 84
    .line 85
    const/16 v2, 0x8

    .line 86
    .line 87
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;-><init>(Ljava/lang/String;I)V

    .line 88
    .line 89
    .line 90
    sput-object v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->MAP_BUFFER_LIST:Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 91
    .line 92
    invoke-static {}, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->$values()[Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 93
    .line 94
    .line 95
    move-result-object v0

    .line 96
    sput-object v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->$VALUES:[Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 97
    .line 98
    invoke-static {v0}, Lg04;->a([Ljava/lang/Enum;)Ljn0;

    .line 99
    .line 100
    .line 101
    move-result-object v0

    .line 102
    sput-object v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 103
    .line 104
    return-void
.end method

.method private constructor <init>(Ljava/lang/String;I)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 2
    .line 3
    .line 4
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
    sget-object v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    return-object v0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;
    .locals 1

    .line 1
    const-class v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;->$VALUES:[Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;

    .line 8
    .line 9
    return-object v0
.end method
