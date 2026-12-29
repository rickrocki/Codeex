.class final Lcom/dsh/mobile/StageProgress$Handles;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/StageProgress;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Handles"
.end annotation


# instance fields
.field private final pointColor:Ljava/lang/reflect/Method;

.field private final pointCtor:Ljava/lang/reflect/Constructor;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/reflect/Constructor<",
            "*>;"
        }
    .end annotation
.end field

.field private final segmentColor:Ljava/lang/reflect/Method;

.field private final segmentCtor:Ljava/lang/reflect/Constructor;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/reflect/Constructor<",
            "*>;"
        }
    .end annotation
.end field

.field private final setPoints:Ljava/lang/reflect/Method;

.field private final setProgress:Ljava/lang/reflect/Method;

.field private final setSegments:Ljava/lang/reflect/Method;

.field private final styleClass:Ljava/lang/Class;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/Class<",
            "*>;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Ljava/lang/Class;Ljava/lang/reflect/Constructor;Ljava/lang/reflect/Method;Ljava/lang/reflect/Constructor;Ljava/lang/reflect/Method;Ljava/lang/reflect/Method;Ljava/lang/reflect/Method;Ljava/lang/reflect/Method;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/Class<",
            "*>;",
            "Ljava/lang/reflect/Constructor<",
            "*>;",
            "Ljava/lang/reflect/Method;",
            "Ljava/lang/reflect/Constructor<",
            "*>;",
            "Ljava/lang/reflect/Method;",
            "Ljava/lang/reflect/Method;",
            "Ljava/lang/reflect/Method;",
            "Ljava/lang/reflect/Method;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/dsh/mobile/StageProgress$Handles;->styleClass:Ljava/lang/Class;

    .line 8
    .line 9
    iput-object p2, p0, Lcom/dsh/mobile/StageProgress$Handles;->pointCtor:Ljava/lang/reflect/Constructor;

    .line 10
    .line 11
    iput-object p3, p0, Lcom/dsh/mobile/StageProgress$Handles;->pointColor:Ljava/lang/reflect/Method;

    .line 12
    .line 13
    iput-object p4, p0, Lcom/dsh/mobile/StageProgress$Handles;->segmentCtor:Ljava/lang/reflect/Constructor;

    .line 14
    .line 15
    iput-object p5, p0, Lcom/dsh/mobile/StageProgress$Handles;->segmentColor:Ljava/lang/reflect/Method;

    .line 16
    .line 17
    iput-object p6, p0, Lcom/dsh/mobile/StageProgress$Handles;->setPoints:Ljava/lang/reflect/Method;

    .line 18
    .line 19
    iput-object p7, p0, Lcom/dsh/mobile/StageProgress$Handles;->setSegments:Ljava/lang/reflect/Method;

    .line 20
    .line 21
    iput-object p8, p0, Lcom/dsh/mobile/StageProgress$Handles;->setProgress:Ljava/lang/reflect/Method;

    .line 22
    .line 23
    return-void
.end method


# virtual methods
.method public final getPointColor()Ljava/lang/reflect/Method;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/StageProgress$Handles;->pointColor:Ljava/lang/reflect/Method;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPointCtor()Ljava/lang/reflect/Constructor;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/lang/reflect/Constructor<",
            "*>;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/StageProgress$Handles;->pointCtor:Ljava/lang/reflect/Constructor;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSegmentColor()Ljava/lang/reflect/Method;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/StageProgress$Handles;->segmentColor:Ljava/lang/reflect/Method;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSegmentCtor()Ljava/lang/reflect/Constructor;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/lang/reflect/Constructor<",
            "*>;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/StageProgress$Handles;->segmentCtor:Ljava/lang/reflect/Constructor;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSetPoints()Ljava/lang/reflect/Method;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/StageProgress$Handles;->setPoints:Ljava/lang/reflect/Method;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSetProgress()Ljava/lang/reflect/Method;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/StageProgress$Handles;->setProgress:Ljava/lang/reflect/Method;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSetSegments()Ljava/lang/reflect/Method;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/StageProgress$Handles;->setSegments:Ljava/lang/reflect/Method;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStyleClass()Ljava/lang/Class;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/lang/Class<",
            "*>;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/StageProgress$Handles;->styleClass:Ljava/lang/Class;

    .line 2
    .line 3
    return-object p0
.end method
