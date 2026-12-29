.class public final enum Lcom/facebook/react/uimanager/style/OutlineStyle;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/style/OutlineStyle$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/facebook/react/uimanager/style/OutlineStyle;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $ENTRIES:Lkotlin/enums/EnumEntries;

.field private static final synthetic $VALUES:[Lcom/facebook/react/uimanager/style/OutlineStyle;

.field public static final Companion:Lcom/facebook/react/uimanager/style/OutlineStyle$Companion;

.field public static final enum DASHED:Lcom/facebook/react/uimanager/style/OutlineStyle;

.field public static final enum DOTTED:Lcom/facebook/react/uimanager/style/OutlineStyle;

.field public static final enum SOLID:Lcom/facebook/react/uimanager/style/OutlineStyle;


# direct methods
.method private static final synthetic $values()[Lcom/facebook/react/uimanager/style/OutlineStyle;
    .locals 3

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/style/OutlineStyle;->SOLID:Lcom/facebook/react/uimanager/style/OutlineStyle;

    .line 2
    .line 3
    sget-object v1, Lcom/facebook/react/uimanager/style/OutlineStyle;->DASHED:Lcom/facebook/react/uimanager/style/OutlineStyle;

    .line 4
    .line 5
    sget-object v2, Lcom/facebook/react/uimanager/style/OutlineStyle;->DOTTED:Lcom/facebook/react/uimanager/style/OutlineStyle;

    .line 6
    .line 7
    filled-new-array {v0, v1, v2}, [Lcom/facebook/react/uimanager/style/OutlineStyle;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/style/OutlineStyle;

    .line 2
    .line 3
    const-string v1, "SOLID"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/uimanager/style/OutlineStyle;-><init>(Ljava/lang/String;I)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lcom/facebook/react/uimanager/style/OutlineStyle;->SOLID:Lcom/facebook/react/uimanager/style/OutlineStyle;

    .line 10
    .line 11
    new-instance v0, Lcom/facebook/react/uimanager/style/OutlineStyle;

    .line 12
    .line 13
    const-string v1, "DASHED"

    .line 14
    .line 15
    const/4 v2, 0x1

    .line 16
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/uimanager/style/OutlineStyle;-><init>(Ljava/lang/String;I)V

    .line 17
    .line 18
    .line 19
    sput-object v0, Lcom/facebook/react/uimanager/style/OutlineStyle;->DASHED:Lcom/facebook/react/uimanager/style/OutlineStyle;

    .line 20
    .line 21
    new-instance v0, Lcom/facebook/react/uimanager/style/OutlineStyle;

    .line 22
    .line 23
    const-string v1, "DOTTED"

    .line 24
    .line 25
    const/4 v2, 0x2

    .line 26
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/uimanager/style/OutlineStyle;-><init>(Ljava/lang/String;I)V

    .line 27
    .line 28
    .line 29
    sput-object v0, Lcom/facebook/react/uimanager/style/OutlineStyle;->DOTTED:Lcom/facebook/react/uimanager/style/OutlineStyle;

    .line 30
    .line 31
    invoke-static {}, Lcom/facebook/react/uimanager/style/OutlineStyle;->$values()[Lcom/facebook/react/uimanager/style/OutlineStyle;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    sput-object v0, Lcom/facebook/react/uimanager/style/OutlineStyle;->$VALUES:[Lcom/facebook/react/uimanager/style/OutlineStyle;

    .line 36
    .line 37
    invoke-static {v0}, Lg04;->a([Ljava/lang/Enum;)Ljn0;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    sput-object v0, Lcom/facebook/react/uimanager/style/OutlineStyle;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 42
    .line 43
    new-instance v0, Lcom/facebook/react/uimanager/style/OutlineStyle$Companion;

    .line 44
    .line 45
    const/4 v1, 0x0

    .line 46
    invoke-direct {v0, v1}, Lcom/facebook/react/uimanager/style/OutlineStyle$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 47
    .line 48
    .line 49
    sput-object v0, Lcom/facebook/react/uimanager/style/OutlineStyle;->Companion:Lcom/facebook/react/uimanager/style/OutlineStyle$Companion;

    .line 50
    .line 51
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

.method public static final fromString(Ljava/lang/String;)Lcom/facebook/react/uimanager/style/OutlineStyle;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/style/OutlineStyle;->Companion:Lcom/facebook/react/uimanager/style/OutlineStyle$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/facebook/react/uimanager/style/OutlineStyle$Companion;->fromString(Ljava/lang/String;)Lcom/facebook/react/uimanager/style/OutlineStyle;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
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
    sget-object v0, Lcom/facebook/react/uimanager/style/OutlineStyle;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    return-object v0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/facebook/react/uimanager/style/OutlineStyle;
    .locals 1

    .line 1
    const-class v0, Lcom/facebook/react/uimanager/style/OutlineStyle;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/facebook/react/uimanager/style/OutlineStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/facebook/react/uimanager/style/OutlineStyle;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/style/OutlineStyle;->$VALUES:[Lcom/facebook/react/uimanager/style/OutlineStyle;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/facebook/react/uimanager/style/OutlineStyle;

    .line 8
    .line 9
    return-object v0
.end method
