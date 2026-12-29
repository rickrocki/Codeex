.class public final Lcom/facebook/react/module/model/ReactModuleInfo;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/module/model/ReactModuleInfo$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/module/model/ReactModuleInfo$Companion;


# instance fields
.field private final canOverrideExistingModule:Z

.field private final className:Ljava/lang/String;

.field private final isCxxModule:Z

.field private final isTurboModule:Z

.field private final name:Ljava/lang/String;

.field private final needsEagerInit:Z


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/module/model/ReactModuleInfo$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/module/model/ReactModuleInfo$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/module/model/ReactModuleInfo;->Companion:Lcom/facebook/react/module/model/ReactModuleInfo$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;ZZZZ)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/facebook/react/module/model/ReactModuleInfo;->name:Ljava/lang/String;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/facebook/react/module/model/ReactModuleInfo;->className:Ljava/lang/String;

    .line 13
    .line 14
    iput-boolean p3, p0, Lcom/facebook/react/module/model/ReactModuleInfo;->canOverrideExistingModule:Z

    .line 15
    .line 16
    iput-boolean p4, p0, Lcom/facebook/react/module/model/ReactModuleInfo;->needsEagerInit:Z

    .line 17
    .line 18
    iput-boolean p5, p0, Lcom/facebook/react/module/model/ReactModuleInfo;->isCxxModule:Z

    .line 19
    .line 20
    iput-boolean p6, p0, Lcom/facebook/react/module/model/ReactModuleInfo;->isTurboModule:Z

    .line 21
    .line 22
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;ZZZZZ)V
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    move p5, p6

    move p6, p7

    .line 23
    invoke-direct/range {p0 .. p6}, Lcom/facebook/react/module/model/ReactModuleInfo;-><init>(Ljava/lang/String;Ljava/lang/String;ZZZZ)V

    return-void
.end method

.method public static final classIsTurboModule(Ljava/lang/Class;)Z
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/Class<",
            "*>;)Z"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/facebook/react/module/model/ReactModuleInfo;->Companion:Lcom/facebook/react/module/model/ReactModuleInfo$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/facebook/react/module/model/ReactModuleInfo$Companion;->classIsTurboModule(Ljava/lang/Class;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method


# virtual methods
.method public final canOverrideExistingModule()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/module/model/ReactModuleInfo;->canOverrideExistingModule:Z

    .line 2
    .line 3
    return p0
.end method

.method public final className()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/module/model/ReactModuleInfo;->className:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final isCxxModule()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/module/model/ReactModuleInfo;->isCxxModule:Z

    .line 2
    .line 3
    return p0
.end method

.method public final isTurboModule()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/module/model/ReactModuleInfo;->isTurboModule:Z

    .line 2
    .line 3
    return p0
.end method

.method public final name()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/module/model/ReactModuleInfo;->name:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final needsEagerInit()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/module/model/ReactModuleInfo;->needsEagerInit:Z

    .line 2
    .line 3
    return p0
.end method
