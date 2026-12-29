.class public final Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;
.super Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Start"
.end annotation


# instance fields
.field private final durationMs:D

.field private final fromValue:D

.field private final interpolator:Landroid/animation/TimeInterpolator;

.field private final key:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;

.field private final persistent:Z

.field private final scale:F

.field private final startTimestampMs:D

.field private final toValue:D

.field private final writer:Lcom/swmansion/reanimated/css/CSSPropertyWriter;


# direct methods
.method public constructor <init>(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;Lcom/swmansion/reanimated/css/CSSPropertyWriter;DDDDLandroid/animation/TimeInterpolator;FZ)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    const/4 v0, 0x0

    .line 11
    invoke-direct {p0, v0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->key:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;

    .line 15
    .line 16
    iput-object p2, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->writer:Lcom/swmansion/reanimated/css/CSSPropertyWriter;

    .line 17
    .line 18
    iput-wide p3, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->fromValue:D

    .line 19
    .line 20
    iput-wide p5, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->toValue:D

    .line 21
    .line 22
    iput-wide p7, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->durationMs:D

    .line 23
    .line 24
    iput-wide p9, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->startTimestampMs:D

    .line 25
    .line 26
    iput-object p11, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->interpolator:Landroid/animation/TimeInterpolator;

    .line 27
    .line 28
    iput p12, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->scale:F

    .line 29
    .line 30
    iput-boolean p13, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->persistent:Z

    .line 31
    .line 32
    return-void
.end method


# virtual methods
.method public final getDurationMs()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->durationMs:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getEndTimestampMs()D
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->startTimestampMs:D

    .line 2
    .line 3
    iget-wide v2, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->durationMs:D

    .line 4
    .line 5
    add-double/2addr v0, v2

    .line 6
    return-wide v0
.end method

.method public final getFromValue()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->fromValue:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getInterpolator()Landroid/animation/TimeInterpolator;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->interpolator:Landroid/animation/TimeInterpolator;

    .line 2
    .line 3
    return-object p0
.end method

.method public getKey()Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->key:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPersistent()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->persistent:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getScale()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->scale:F

    .line 2
    .line 3
    return p0
.end method

.method public final getStartTimestampMs()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->startTimestampMs:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getToValue()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->toValue:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getWriter()Lcom/swmansion/reanimated/css/CSSPropertyWriter;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->writer:Lcom/swmansion/reanimated/css/CSSPropertyWriter;

    .line 2
    .line 3
    return-object p0
.end method
