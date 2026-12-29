.class public final Lcom/swmansion/enriched/markdown/MeasurementStore$slotMeasurer$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/MeasurementStore;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public discard()V
    .locals 0

    .line 1
    invoke-static {}, Lcom/swmansion/enriched/markdown/MeasurementStore;->access$nativeDiscardBlockSlotFrames()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public measure(Ljava/lang/String;FFF)F
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/MeasurementStore;->access$nativeMeasureBlockSlot(Ljava/lang/String;FFF)F

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method
