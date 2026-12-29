.class final enum Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/uimanager/TouchTargetHelper;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x401a
    name = "TouchTargetReturnType"
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $ENTRIES:Lkotlin/enums/EnumEntries;

.field private static final synthetic $VALUES:[Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;

.field public static final enum CHILD:Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;

.field public static final enum SELF:Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;


# direct methods
.method private static final synthetic $values()[Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;
    .locals 2

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;->SELF:Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;

    .line 2
    .line 3
    sget-object v1, Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;->CHILD:Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;

    .line 4
    .line 5
    filled-new-array {v0, v1}, [Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;

    .line 2
    .line 3
    const-string v1, "SELF"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;-><init>(Ljava/lang/String;I)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;->SELF:Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;

    .line 10
    .line 11
    new-instance v0, Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;

    .line 12
    .line 13
    const-string v1, "CHILD"

    .line 14
    .line 15
    const/4 v2, 0x1

    .line 16
    invoke-direct {v0, v1, v2}, Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;-><init>(Ljava/lang/String;I)V

    .line 17
    .line 18
    .line 19
    sput-object v0, Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;->CHILD:Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;

    .line 20
    .line 21
    invoke-static {}, Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;->$values()[Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    sput-object v0, Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;->$VALUES:[Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;

    .line 26
    .line 27
    invoke-static {v0}, Lg04;->a([Ljava/lang/Enum;)Ljn0;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    sput-object v0, Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 32
    .line 33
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
    sget-object v0, Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    return-object v0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;
    .locals 1

    .line 1
    const-class v0, Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;->$VALUES:[Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/facebook/react/uimanager/TouchTargetHelper$TouchTargetReturnType;

    .line 8
    .line 9
    return-object v0
.end method
